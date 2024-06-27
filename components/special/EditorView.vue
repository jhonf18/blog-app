<script setup lang="ts">
const props = defineProps<{ modelValue: string }>();

type Emits = {
  (event: "update:modelValue", value: string): void;
};
const emit = defineEmits<Emits>();

const classes =
  "prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl focus:outline-none";

const { editor } = useEditorApp(
  () => props.modelValue,
  emit,
  "",
  classes,
  false
);

onBeforeMount(() => {
  unref(editor)?.destroy();
});
</script>

<template>
  <TiptapEditorContent :editor="editor" class="editor-view" />
</template>
