// Turns the formulas of the pasted content into math, like the written ones. It is done
// before inserting it, so the autoformat of the pasted text can't change the latex
import type { Fragment, Node as ProseMirrorNode, Slice } from "@tiptap/pm/model";
import type { EditorState } from "@tiptap/pm/state";
import {
  getScanText,
  isValidLatex,
  scanMath,
} from "~/utils/editor/mathSyntax";

const toArray = (parent: Fragment | ProseMirrorNode): ProseMirrorNode[] => {
  const nodes: ProseMirrorNode[] = [];
  parent.forEach((node) => nodes.push(node));
  return nodes;
};

// A block formula written in several lines is pasted as several paragraphs
const joinBlockMath = (nodes: ProseMirrorNode[]): ProseMirrorNode[] => {
  const result: ProseMirrorNode[] = [];
  const isOpen = (text: string): boolean =>
    scanMath(text).open?.delimiter === "$$";

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]!;
    let text = node.textContent;
    let end = i;

    if (node.type.name === "paragraph" && text.trimStart().startsWith("$$")) {
      while (isOpen(text) && nodes[end + 1]?.type.name === "paragraph") {
        end++;
        text += ` ${nodes[end]!.textContent}`;
      }
    }

    if (end > i && !isOpen(text) && text.trimEnd().endsWith("$$")) {
      result.push(node.type.create(node.attrs, node.type.schema.text(text)));
      i = end;
    } else {
      result.push(node);
    }
  }

  return result;
};

// A block formula splits the paragraph that has it
const splitTextblock = (textblock: ProseMirrorNode): ProseMirrorNode[] => {
  const formulas = scanMath(getScanText(textblock)).formulas.filter(
    ({ latex }) => isValidLatex(latex)
  );
  if (formulas.length === 0) return [textblock];

  const { nodes } = textblock.type.schema;
  const blocks: ProseMirrorNode[] = [];
  let inline: ProseMirrorNode[] = [];
  let position = 0;

  const addText = (to: number): void => {
    inline.push(...toArray(textblock.content.cut(position, to)));
  };
  const closeTextblock = (): void => {
    // Only spaces around a block formula don't make a paragraph
    if (inline.some((node) => !node.isText || node.text!.trim())) {
      blocks.push(textblock.type.create(textblock.attrs, inline));
    }
    inline = [];
  };

  for (const { delimiter, from, to, latex } of formulas) {
    addText(from);
    const attrs = { latex: latex.trim() };

    if (delimiter === "$") {
      inline.push(nodes.inlineMath!.create(attrs));
    } else {
      closeTextblock();
      blocks.push(nodes.blockMath!.create(attrs));
    }
    position = to;
  }
  addText(textblock.content.size);
  closeTextblock();

  return blocks;
};

const convertBlocks = (nodes: ProseMirrorNode[]): ProseMirrorNode[] =>
  joinBlockMath(nodes).flatMap((node) => {
    if (node.isLeaf || node.type.spec.code) return [node];
    if (node.isTextblock) return splitTextblock(node);

    // e.g. a list or a quote
    const { schema } = node.type;
    let content = schema.topNodeType.create(
      null,
      convertBlocks(toArray(node))
    ).content;
    if (content.eq(node.content)) return [node];

    // The first node of a list item must be a paragraph
    if (!node.type.validContent(content)) {
      content = content.addToStart(schema.nodes.paragraph!.create());
    }
    return [node.copy(content)];
  });

// Number of nodes that can be joined with the text around the paste, in one side
const openDepth = (
  fragment: Fragment,
  side: "firstChild" | "lastChild"
): number => {
  let depth = 0;
  for (let node = fragment[side]; node && !node.isLeaf; node = node[side]) {
    depth++;
  }
  return depth;
};

export const convertPastedMath = (slice: Slice, state: EditorState): Slice => {
  const { $from } = state.selection;
  // In the code "$" is not a delimiter
  if (
    $from.parent.type.spec.code ||
    $from.marks().some((mark) => mark.type.spec.code)
  ) {
    return slice;
  }

  const { schema } = state;
  const paragraph = schema.nodes.paragraph!;
  const pasted = toArray(slice.content);
  // A part of a paragraph, without the paragraph
  const isInline = !!pasted[0]?.isInline;
  const blocks = convertBlocks(
    isInline ? [paragraph.create(null, pasted)] : pasted
  );
  let content =
    isInline && blocks.length === 1 && blocks[0]!.type === paragraph
      ? blocks[0]!.content
      : schema.topNodeType.create(null, blocks).content;
  if (content.eq(slice.content)) return slice;

  const openStart = Math.min(
    isInline ? 1 : slice.openStart,
    openDepth(content, "firstChild")
  );
  let openEnd = Math.min(
    isInline ? 1 : slice.openEnd,
    openDepth(content, "lastChild")
  );
  // After a block formula at the end, a paragraph to keep writing
  if (content.lastChild?.type === schema.nodes.blockMath) {
    content = content.addToEnd(paragraph.create());
    openEnd = 1;
  }

  // The class is taken from the slice, to use the same copy of ProseMirror
  const SliceClass = slice.constructor as typeof Slice;
  return new SliceClass(content, openStart, openEnd);
};
