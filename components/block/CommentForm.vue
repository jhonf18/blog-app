<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    // Returns true when the comment was saved, so the editor can be cleared
    onSubmit: (content: string) => Promise<boolean>;
    placeholder?: string;
    submitLabel?: string;
  }>(),
  {
    placeholder: "Write your comment here...",
    submitLabel: "Comment",
  }
);

const content = ref("");
// The editor only reads its value on creation, so a new key resets it
const editorKey = ref(0);
const processingRequest = ref(false);

// The equations have no text, the latex is in the data-latex attribute
const hasEquation = (html: string): boolean =>
  /data-type="(inline|block)-math"/.test(html);

const isEmpty = computed(
  () =>
    !content.value.includes("<img") &&
    !hasEquation(content.value) &&
    content.value.replace(/<[^>]*>/g, "").trim() === ""
);

const submit = async (): Promise<void> => {
  if (processingRequest.value || isEmpty.value) return;

  processingRequest.value = true;
  const saved = await props.onSubmit(content.value);

  if (saved) {
    content.value = "";
    editorKey.value++;
  }
  processingRequest.value = false;
};
</script>

<template>
  <div>
    <Editor
      :key="editorKey"
      :all-controls="false"
      v-model="content"
      :placeholder="placeholder"
    ></Editor>
    <div class="flex flex-row-reverse mt-3">
      <Button
        variant="secondary"
        :loading="processingRequest"
        :disabled="isEmpty"
        @click="submit"
      >
        {{ submitLabel }}
      </Button>
    </div>
  </div>
</template>
