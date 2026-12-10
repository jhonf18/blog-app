import "katex/dist/katex.min.css";

import { Image as ImageTiptap } from "@tiptap/extension-image";
import { TaskItem as TaskItemTiptap } from "@tiptap/extension-task-item";
import { TaskList as TaskListTiptap } from "@tiptap/extension-task-list";
import { Underline as UnderlineTiptap } from "@tiptap/extension-underline";
import { Subscript as SubscriptTiptap } from "@tiptap/extension-subscript";
import { Superscript as SuperscriptTiptap } from "@tiptap/extension-superscript";
import { Typography as TypographyTiptap } from "@tiptap/extension-typography";
import { TextAlign as TextAlignTiptap } from "@tiptap/extension-text-align";
import { Mathematics as MathematicsTiptap } from "@tiptap/extension-mathematics";
import { Link as LinkTiptap } from "@tiptap/extension-link";
import { Placeholder as PlaceholderTiptap } from "@tiptap/extension-placeholder";
import { CodeBlockLowlight as CodeBlockLowlightTiptap } from "@tiptap/extension-code-block-lowlight";
import { common, createLowlight } from "lowlight";
import { CodeBlockWithCopy } from "~/utils/editor/codeBlockWithCopy";

const lowlight = createLowlight(common);

type Emits = {
  (event: "update:modelValue", value: string): void;
};

export const useEditorApp = (
  value: () => string,
  emit: Emits,
  placeholder: string,
  classes: string,
  editable = true
) => {
  const editor = useEditor({
    content: value(),
    editable: editable,
    extensions: [
      TiptapStarterKit.configure({
        codeBlock: false,
      }),
      ImageTiptap.configure({
        inline: true,
      }),
      TaskListTiptap,
      TaskItemTiptap.configure({
        nested: true,
      }),
      UnderlineTiptap,
      SubscriptTiptap,
      SuperscriptTiptap,
      TypographyTiptap,
      TextAlignTiptap.configure({
        types: ["heading", "paragraph", "image"],
      }),
      MathematicsTiptap,
      LinkTiptap.configure({
        HTMLAttributes: {
          class: "link cursor-pointer",
          rel: "noopener noreferrer",
        },
      }),
      // The read-only views also have a button to copy the code
      (editable ? CodeBlockLowlightTiptap : CodeBlockWithCopy).configure({
        lowlight,
      }),
      PlaceholderTiptap.configure({
        placeholder,
      }),
    ],
    onUpdate: ({ editor }) => {
      emit("update:modelValue", editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: classes,
      },
    },
  });

  return { editor };
};
