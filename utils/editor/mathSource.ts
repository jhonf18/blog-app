// Editing a formula: a click turns it into its source, "$x$" or "$$x$$", and it is rendered
// again when the cursor leaves it, with Enter or writing the closing "$"
import { Extension } from "@tiptap/core";
import type { Editor, Range } from "@tiptap/core";
import { BlockMath, InlineMath } from "@tiptap/extension-mathematics";
import type { Node as ProseMirrorNode, Slice } from "@tiptap/pm/model";
import type {
  NodeSelection,
  Selection,
  Transaction,
} from "@tiptap/pm/state";
import type { EditorView } from "@tiptap/pm/view";
import { insertBlock } from "~/utils/editor/mathematics";
import { convertPastedMath } from "~/utils/editor/mathPaste";
import { parseSource } from "~/utils/editor/mathSyntax";

// Position of the source that is being edited in each editor
const editedSources = new WeakMap<Editor, Range>();

const readSource = (doc: ProseMirrorNode, { from, to }: Range): string =>
  doc.textBetween(from, to, "\n", (leaf) =>
    leaf.type.name === "hardBreak" ? "\n" : "￼"
  );

// Renders the source being edited. Returns the transaction and the position after the
// formula, or null when it is not a formula anymore and stays as text
const renderSource = (
  editor: Editor
): { tr: Transaction; end: number } | null => {
  const range = editedSources.get(editor);
  if (!range) return null;
  // Deleted before dispatching, which runs the listeners of the selection again
  editedSources.delete(editor);

  const { doc, schema, tr } = editor.state;
  const $from = doc.resolve(range.from);
  if (!$from.parent.isTextblock || range.to > $from.end()) return null;

  const formula = parseSource(readSource(doc, range));
  if (!formula) return null;

  const isBlock = formula.delimiter === "$$";
  const type = schema.nodes[isBlock ? BlockMath.name : InlineMath.name]!;
  const node = type.create({ latex: formula.latex });
  let end: number;

  if (isBlock) {
    tr.delete(range.from, range.to);
    end = insertBlock(tr, range.from, node);
  } else {
    tr.replaceWith(range.from, range.to, node);
    end = range.from + node.nodeSize;
  }
  editor.view.dispatch(tr);

  return { tr, end };
};

// Renders the source and leaves the cursor after the formula
const finishSource = (editor: Editor): boolean => {
  const rendered = renderSource(editor);
  if (!rendered) return false;

  editor.commands.setTextSelection(rendered.end);
  return true;
};

const isMath = (node?: ProseMirrorNode | null): node is ProseMirrorNode =>
  node?.type.name === InlineMath.name || node?.type.name === BlockMath.name;

// The formula as it is written, with its delimiters
const toSource = (node: ProseMirrorNode): string => {
  const delimiter = node.type.name === BlockMath.name ? "$$" : "$";
  return `${delimiter}${node.attrs.latex}${delimiter}`;
};

// Replaces the range, which has the formula, with a source and puts the cursor in it
const openSource = (
  editor: Editor,
  node: ProseMirrorNode,
  range: Range,
  source: string,
  cursor: number
): void => {
  // Another formula being edited is rendered first, which can move this one
  const rendered = renderSource(editor);
  const move = (pos: number): number =>
    rendered ? rendered.tr.mapping.map(pos) : pos;
  const { schema } = editor.state;
  const isBlock = node.type.name === BlockMath.name;
  const content = isBlock
    ? schema.nodes.paragraph!.create(null, schema.text(source))
    : schema.text(source);
  // The block has one more position, the opening of its paragraph
  const from = move(range.from) + (isBlock ? 1 : 0);

  editor
    .chain()
    .command(({ tr }) => {
      tr.replaceWith(move(range.from), move(range.to), content);
      return true;
    })
    .setTextSelection(from + cursor)
    .focus()
    .run();

  editedSources.set(editor, { from, to: from + source.length });
};

// A click on a formula shows its source, with the cursor at the end of the latex
export const editMathSource = (
  editor: Editor,
  node: ProseMirrorNode,
  pos: number
): void => {
  const source = toSource(node);
  const delimiter = node.type.name === BlockMath.name ? 2 : 1;
  const range = { from: pos, to: pos + node.nodeSize };

  openSource(editor, node, range, source, source.length - delimiter);
};

// The formula that a delete key would remove, and the range that its source replaces
const findDeletedMath = (
  selection: Selection,
  backward: boolean
): { node: ProseMirrorNode; range: Range } | null => {
  const { $from, from, to, empty } = selection;
  // Selected with the arrows
  const { node: selected } = selection as NodeSelection;
  if (isMath(selected)) return { node: selected, range: { from, to } };
  if (!empty) return null;

  const next = backward ? $from.nodeBefore : $from.nodeAfter;
  if (next) {
    if (!isMath(next)) return null;
    const range = backward
      ? { from: from - next.nodeSize, to: from }
      : { from, to: from + next.nodeSize };
    return { node: next, range };
  }
  if (!$from.parent.isTextblock) return null;

  // At the edge of a paragraph, the block formula next to it
  const index = $from.index(-1) + (backward ? -1 : 1);
  const block = $from.node(-1).maybeChild(index);
  if (!isMath(block)) return null;

  const start = backward ? $from.before() - block.nodeSize : $from.after();
  const range = { from: start, to: start + block.nodeSize };
  // An empty paragraph is not kept, the cursor goes into the formula
  if ($from.parent.content.size === 0) {
    if (backward) range.to = $from.after();
    else range.from = $from.before();
  }
  return { node: block, range };
};

// Deleting a formula doesn't remove it at once: its source appears with one "$" less,
// as if it were text. "direction" is -1 for Backspace and 1 for Delete
const deleteIntoFormula = (editor: Editor, direction: -1 | 1): boolean => {
  const backward = direction === -1;
  const found = findDeletedMath(editor.state.selection, backward);
  if (!found) return false;

  const { node, range } = found;
  const full = toSource(node);
  const source = backward ? full.slice(0, -1) : full.slice(1);
  openSource(editor, node, range, source, backward ? source.length : 0);

  return true;
};

// Writing the closing "$" of a source steps over the one that is already there
const typeDollarInSource = (
  editor: Editor,
  from: number,
  to: number,
  text: string
): boolean => {
  const range = editedSources.get(editor);
  if (!range || text !== "$" || from < range.from || to > range.to) {
    return false;
  }

  const { doc } = editor.state;
  const before = readSource(doc, { from: range.from, to: from });
  const after = readSource(doc, { from, to: range.to });
  // "\$" is a literal dollar
  const escaped = before.match(/\\*$/)![0].length % 2 === 1;

  if (from === to && !escaped && /^\$+$/.test(after)) {
    editor.commands.setTextSelection(from + 1);
  } else {
    editor
      .chain()
      .command(({ tr }) => {
        tr.insertText(text, from, to);
        return true;
      })
      .setTextSelection(from + 1)
      .run();
  }

  // The source is closed
  if (editedSources.get(editor)?.to === from + 1) finishSource(editor);
  return true;
};

export const MathSource = Extension.create({
  name: "mathSource",
  // Its Enter goes before the one of the paragraphs
  priority: 1000,

  addKeyboardShortcuts() {
    return {
      Enter: () => finishSource(this.editor),
      Escape: () => finishSource(this.editor),
      Backspace: () => deleteIntoFormula(this.editor, -1),
      // "$" is written with Shift, which can still be pressed when deleting
      "Shift-Backspace": () => deleteIntoFormula(this.editor, -1),
      Delete: () => deleteIntoFormula(this.editor, 1),
    };
  },

  // Moves the position of the source with the changes of the document
  onTransaction({ transaction }) {
    const source = editedSources.get(this.editor);
    if (!source || !transaction.docChanged) return;

    const { mapping, doc } = transaction;
    const start = mapping.mapResult(source.from, -1);
    const end = mapping.mapResult(source.to, 1);
    // The text around the source was replaced too, for example all the content
    if (start.deletedAcross || end.deletedAcross) {
      editedSources.delete(this.editor);
      return;
    }

    let range = { from: start.pos, to: end.pos };
    const text = readSource(doc, range);

    // The text written just before or after the delimiters is not part of the formula
    if (!text.startsWith("$") || !text.endsWith("$")) {
      const inner = {
        from: mapping.map(source.from, 1),
        to: mapping.map(source.to, -1),
      };
      if (parseSource(readSource(doc, inner))) range = inner;
    }

    if (range.from < range.to) editedSources.set(this.editor, range);
    else editedSources.delete(this.editor);
  },

  onSelectionUpdate() {
    const range = editedSources.get(this.editor);
    if (!range) return;

    const { from, to } = this.editor.state.selection;
    if (from < range.from || to > range.to) renderSource(this.editor);
  },

  onBlur() {
    // When the window loses the focus, the editor keeps it and the source stays open
    if (document.activeElement !== this.editor.view.dom) {
      renderSource(this.editor);
    }
  },
});

// Props of the editable editors, for the pasted formulas and the sources being edited
export const mathEditorProps = (getEditor: () => Editor) => ({
  handleDOMEvents: {
    // A click on a formula only edits it. Without this the cursor would move first, the
    // open source would be rendered and the formula would move away from the pointer
    mousedown: (_view: EditorView, event: MouseEvent): boolean => {
      const target = event.target as Element;
      if (!target.closest(".tiptap-mathematics-render")) return false;

      event.preventDefault();
      return true;
    },
  },
  handleTextInput: (
    _view: EditorView,
    from: number,
    to: number,
    text: string
  ): boolean => typeDollarInSource(getEditor(), from, to, text),
  // "Paste without format" keeps the text, and so does pasting inside a source
  transformPasted: (slice: Slice, view: EditorView, plain: boolean): Slice =>
    plain || editedSources.has(getEditor())
      ? slice
      : convertPastedMath(slice, view.state),
});
