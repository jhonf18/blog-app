<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    // Returns true when the comment was saved, so the editor can be cleared
    onSubmit: (content: string) => Promise<boolean>;
    placeholder?: string;
    submitLabel?: string;
    // Content of the comment that is being edited
    initialContent?: string;
    // The cancel button is only shown when this is given
    onCancel?: () => void;
  }>(),
  {
    placeholder: "Write your comment here...",
    submitLabel: "Comment",
    initialContent: "",
  }
);

const content = ref(props.initialContent);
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
    <div class="flex flex-row-reverse flex-wrap items-center gap-y-2 mt-3">
      <Button
        variant="secondary"
        :loading="processingRequest"
        :disabled="isEmpty"
        @click="submit"
      >
        {{ submitLabel }}
      </Button>
      <Button
        v-if="onCancel"
        variant="outline-secondary"
        class="mr-2"
        @click="onCancel"
      >
        Cancel
      </Button>
      <p class="mr-auto text-xs text-gray-500">
        Use <code class="px-1 rounded bg-gray-200">$…$</code> for inline math and
        <code class="px-1 rounded bg-gray-200">$$…$$</code> for display math.
        <!-- In a new tab, so the comment being written is not lost -->
        <nuxt-link to="/help#math" target="_blank" class="link">
          Formatting help
        </nuxt-link>
      </p>
    </div>
  </div>
</template>
