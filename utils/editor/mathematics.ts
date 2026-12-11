// Math nodes of the editor, with the input rules of "$x$" and "$$x$$"
import { InputRule } from "@tiptap/core";
import type { AnyExtension, Range } from "@tiptap/core";
import { BlockMath, InlineMath } from "@tiptap/extension-mathematics";
import type { Node as ProseMirrorNode } from "@tiptap/pm/model";
import type { EditorState, Transaction } from "@tiptap/pm/state";
import {
  findBlockMath,
  findInlineMath,
  getScanText,
  isInsideOpenMath,
} from "~/utils/editor/mathSyntax";

const skipInsideMath = (rule: InputRule): InputRule =>
  new InputRule({
    find: rule.find,
    handler: (props) => {
      const $pos = props.state.doc.resolve(props.range.to);
      const before = getScanText($pos.parent).slice(0, $pos.parentOffset);

      return isInsideOpenMath(before) ? null : rule.handler(props);
    },
  });

// Stops the autoformat of an extension inside a formula, because it changes the latex
// while it is written: "^2" to "²", "'" to "’", "* a *" to italic...
export const guardInputRules = <T extends AnyExtension>(extension: T): T =>
  (extension as any).extend({
    addInputRules(this: { parent?: () => InputRule[] }) {
      return (this.parent?.() ?? []).map(skipInsideMath);
    },
    // StarterKit is a group of extensions, each one has its own rules
    addExtensions(this: { parent?: () => AnyExtension[] }) {
      return (this.parent?.() ?? []).map(guardInputRules);
    },
  });

const hasCode = (state: EditorState, { from, to }: Range): boolean =>
  state.doc.rangeHasMark(from, to, state.schema.marks.code!);

// Inserts a block in the position, splitting the paragraph when it is in the middle.
// Returns the position of the text after the block, to keep writing there
export const insertBlock = (
  tr: Transaction,
  pos: number,
  node: ProseMirrorNode
): number => {
  const $pos = tr.doc.resolve(pos);
  const parent = $pos.node(-1);
  const index = $pos.index(-1);
  const atStart = $pos.parentOffset === 0;
  const atEnd = $pos.parentOffset === $pos.parent.content.size;
  let start: number;

  if (atStart && atEnd && parent.canReplaceWith(index, index + 1, node.type)) {
    start = $pos.before();
    tr.replaceWith(start, $pos.after(), node);
  } else if (atStart && parent.canReplaceWith(index, index, node.type)) {
    start = $pos.before();
    tr.insert(start, node);
  } else if (atEnd && parent.canReplaceWith(index + 1, index + 1, node.type)) {
    start = $pos.after();
    tr.insert(start, node);
  } else {
    // In the middle of the text, or in the first paragraph of a list item, which can't
    // be replaced by a block
    tr.split(pos);
    start = pos + 1;
    tr.insert(start, node);
  }

  const end = start + node.nodeSize;
  if (!tr.doc.resolve(end).nodeAfter?.isTextblock) {
    tr.insert(end, tr.doc.type.schema.nodes.paragraph!.create());
  }

  return end + 1;
};

export const InlineMathDollar = InlineMath.extend({
  addInputRules() {
    return [
      new InputRule({
        find: findInlineMath,
        handler: ({ state, range, match }) => {
          if (hasCode(state, range)) return null;

          const node = this.type.create({ latex: match.data?.latex });
          state.tr.replaceWith(range.from, range.to, node);
        },
      }),
    ];
  },
});

export const BlockMathDollar = BlockMath.extend({
  addInputRules() {
    return [
      new InputRule({
        find: findBlockMath,
        handler: ({ state, range, match, commands }) => {
          if (hasCode(state, range)) return null;

          const node = this.type.create({ latex: match.data?.latex });
          const { tr } = state;
          tr.delete(range.from, range.to);
          commands.setTextSelection(insertBlock(tr, range.from, node));
        },
      }),
    ];
  },
});
