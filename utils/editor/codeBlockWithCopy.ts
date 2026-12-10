import { CodeBlockLowlight as CodeBlockLowlightTiptap } from "@tiptap/extension-code-block-lowlight";

const COPIED_LABEL_MS = 2000;

// Code block for the read-only views. It adds a button that copies the code to the clipboard
export const CodeBlockWithCopy = CodeBlockLowlightTiptap.extend({
  addNodeView() {
    return ({ node }) => {
      const dom = document.createElement("div");
      dom.className = "code-block";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "code-block-copy";
      button.textContent = "Copy";
      button.setAttribute("aria-label", "Copy code");
      button.contentEditable = "false";

      const pre = document.createElement("pre");
      const code = document.createElement("code");
      if (node.attrs.language) {
        code.className = `${this.options.languageClassPrefix}${node.attrs.language}`;
      }
      pre.appendChild(code);
      dom.append(button, pre);

      let timer: ReturnType<typeof setTimeout> | undefined;

      const showLabel = (label: string): void => {
        button.textContent = label;
        clearTimeout(timer);
        timer = setTimeout(() => {
          button.textContent = "Copy";
        }, COPIED_LABEL_MS);
      };

      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(node.textContent);
          showLabel("Copied!");
        } catch {
          // The clipboard needs a secure context and the permission of the browser
          showLabel("Failed");
        }
      });

      return {
        dom,
        contentDOM: code,
        // The label changes by itself: only the code must be watched by the editor
        ignoreMutation: (mutation) =>
          mutation.type !== "selection" && !code.contains(mutation.target),
        destroy: () => clearTimeout(timer),
      };
    };
  },
});
