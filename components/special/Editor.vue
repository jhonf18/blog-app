<script setup lang="ts">
import type { IEditorProps } from "~/types/components/IEditor";

const props = withDefaults(defineProps<IEditorProps>(), {
  allControls: true,
  placeholder: "Write something awsome ...",
});

type Emits = {
  (event: "update:modelValue", value: string): void;
};
const emit = defineEmits<Emits>();

const classes =
  "prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl focus:outline-none bg-white px-3 py-6 max-h-4rem overflow-y-auto border rounded-b";

const { editor } = useEditorApp(
  () => props.modelValue,
  emit,
  props.placeholder,
  classes
);

onBeforeMount(() => {
  unref(editor)?.destroy();
});
</script>

<template>
  <div class="editor-container" v-if="editor">
    <EditorButtons :editor="editor" :all-controls="allControls"></EditorButtons>
    <TiptapEditorContent
      :editor="editor"
      ref="editorBaseRef"
    ></TiptapEditorContent>
  </div>
</template>
