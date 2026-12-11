// How the formulas are written, like in LaTeX: "$x$" in the line and "$$x$$" in their own block
import type { InputRuleMatch } from "@tiptap/core";
import type { Node as ProseMirrorNode } from "@tiptap/pm/model";

export type IMathDelimiter = "$" | "$$";

export type IFormula = {
  delimiter: IMathDelimiter;
  // Indexes in the text, with the delimiters
  from: number;
  to: number;
  latex: string;
};

type IOpenMath = Pick<IFormula, "delimiter" | "from">;

// "$5 and" is a price, not the start of a formula
const PRICE_PATTERN = /^\$\d[\d.,]*\s+\p{L}{2,}/u;

// Reads the text and gives its formulas, and the one that is still open at the end
export const scanMath = (
  text: string
): { formulas: IFormula[]; open: IOpenMath | null } => {
  const formulas: IFormula[] = [];
  // The cast keeps TypeScript from narrowing it to "null" inside the loop
  let open = null as IOpenMath | null;
  // Between backticks "$" is code, for example `$HOME`
  let inCode = false;

  const close = (end: number): void => {
    const { delimiter, from } = open!;
    const latex = text.slice(from + delimiter.length, end);
    formulas.push({ delimiter, from, to: end + delimiter.length, latex });
    open = null;
  };

  for (let i = 0; i < text.length; i++) {
    if (text[i] === "\n") {
      // A formula of the line can't have line breaks, a block one can
      if (open?.delimiter === "$") open = null;
      inCode = false;
    } else if (inCode) {
      inCode = text[i] !== "`";
    } else if (text[i] === "\\") {
      // "\$" is a literal dollar, it never opens or closes a formula
      i++;
    } else if (text[i] === "`" && !open && /^$|[\s([{]/.test(text.charAt(i - 1))) {
      // After a letter it is not the start of a code, and inside a formula it is latex
      inCode = true;
    } else if (text[i] === "$" && text[i + 1] === "$") {
      if (open?.delimiter === "$$") close(i);
      else open = { delimiter: "$$", from: i };
      i++;
    } else if (text[i] === "$" && open?.delimiter !== "$$") {
      // Like in Markdown: no space after the opening "$" nor before the closing one,
      // and no number after it, as in "$5-$10"
      const closes: boolean =
        open !== null &&
        /\S/.test(text[i - 1]!) &&
        !/\d/.test(text.charAt(i + 1));

      if (closes) close(i);
      else if (/^\s/.test(text.slice(i + 1))) open = null;
      else open = { delimiter: "$", from: i };
    }
  }

  return { formulas, open };
};

export const isValidLatex = (latex: string): boolean => {
  // Without the escaped characters, like "\$" or "\{"
  const rest = latex.replace(/\\[\s\S]/g, "");

  return (
    latex.trim() !== "" &&
    !rest.includes("$") &&
    // The closing "$" is escaped
    !rest.endsWith("\\") &&
    // Another formula or an image is in the middle
    !/%leaf%|￼/.test(latex)
  );
};

// The "$" just written closes a formula
const findWrittenMath = (
  text: string,
  delimiter: IMathDelimiter
): InputRuleMatch | null => {
  const formula = scanMath(text).formulas.at(-1);
  if (
    formula?.to !== text.length ||
    formula.delimiter !== delimiter ||
    !isValidLatex(formula.latex)
  ) {
    return null;
  }

  return {
    index: formula.from,
    text: text.slice(formula.from),
    data: { latex: formula.latex.trim() },
  };
};

export const findInlineMath = (text: string): InputRuleMatch | null =>
  findWrittenMath(text, "$");

export const findBlockMath = (text: string): InputRuleMatch | null =>
  findWrittenMath(text, "$$");

// Reads a text that must be only one formula, with its delimiters
export const parseSource = (
  source: string
): Pick<IFormula, "delimiter" | "latex"> | null => {
  const match = /^(\$\$?)([\s\S]*)\1$/.exec(source);
  if (!match || !isValidLatex(match[2]!)) return null;

  return {
    delimiter: match[1] as IMathDelimiter,
    latex: match[2]!.trim(),
  };
};

export const isInsideOpenMath = (text: string): boolean => {
  const { open } = scanMath(text);
  return open !== null && !PRICE_PATTERN.test(text.slice(open.from));
};

// One character for each position of the paragraph, so the indexes of the text are also
// positions. The inline code is left out, there "$" is not a delimiter
export const getScanText = (textblock: ProseMirrorNode): string => {
  let text = "";

  textblock.forEach((node) => {
    if (node.type.name === "hardBreak") text += "\n";
    else if (!node.isText) text += "￼";
    else if (node.marks.some((mark) => mark.type.spec.code))
      text += " ".repeat(node.nodeSize);
    else text += node.text;
  });

  return text;
};
