<script setup lang="ts">
import type { TiptapEditor } from "#imports";
import type Modal from "../common/Modal.vue";
const { editor, allControls = true } = defineProps<{
  editor: TiptapEditor | undefined;
  allControls: boolean;
}>();

const modalToAddImageRef = ref<InstanceType<typeof Modal> | null>(null);
const modalToSetLinkRef = ref<InstanceType<typeof Modal> | null>(null);

const imageURL = ref("");
const linkURL = ref("");

const addImage = () => {
  modalToAddImageRef.value?.open();
};

const setLink = () => {
  linkURL.value = unref(editor)?.getAttributes("link").href;
  modalToSetLinkRef.value?.open();
};

const onClosedModalToAddImage = (from?: string) => {
  if (from === "button") {
    if (imageURL.value !== "" && imageURL.value.length > 5) {
      unref(editor)?.chain().focus().setImage({ src: imageURL.value }).run();
      imageURL.value = "";
      modalToAddImageRef.value?.hide();
    }
  }
};

const onClosedModalToSetLink = (from?: string) => {
  if (linkURL.value === "")
    unref(editor)?.chain().focus().extendMarkRange("link").unsetLink().run();
  else if (linkURL.value !== "" && from === "button")
    unref(editor)
      ?.chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: linkURL.value })
      .run();
};
</script>

<template>
  <div class="editor-buttons" v-if="allControls && editor">
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleSuperscript().run()"
      :class="{ 'is-active': editor.isActive('superscript') }"
      title="Superscript text"
    >
      <Icon name="tabler:superscript"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleSubscript().run()"
      :class="{ 'is-active': editor.isActive('subscript') }"
      title="Subscript text"
    >
      <Icon name="tabler:subscript"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().setParagraph().run()"
      :class="{ 'is-active': editor.isActive('paragraph') }"
      title="Paragraph"
    >
      <Icon name="tabler:pilcrow"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleHeading({ level: 1 }).run()"
      :class="{ 'is-active': editor.isActive('heading', { level: 1 }) }"
      title="Heading 1"
    >
      <Icon name="tabler:h-1"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
      :class="{ 'is-active': editor.isActive('heading', { level: 2 }) }"
      title="Heading 2"
    >
      <Icon name="tabler:h-2"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
      :class="{ 'is-active': editor.isActive('heading', { level: 3 }) }"
      title="Heading 3"
    >
      <Icon name="tabler:h-3"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleHeading({ level: 4 }).run()"
      :class="{ 'is-active': editor.isActive('heading', { level: 4 }) }"
      title="Heading 4"
    >
      <Icon name="tabler:h-4"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleHeading({ level: 5 }).run()"
      :class="{ 'is-active': editor.isActive('heading', { level: 5 }) }"
      title="Heading 5"
    >
      <Icon name="tabler:h-5"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().setTextAlign('left').run()"
      :class="{ 'is-active': editor.isActive({ textAlign: 'left' }) }"
      title="Align left"
    >
      <Icon name="tabler:align-left"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().setTextAlign('center').run()"
      :class="{ 'is-active': editor.isActive({ textAlign: 'center' }) }"
      title="Align center"
    >
      <Icon name="tabler:align-center"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().setTextAlign('right').run()"
      :class="{ 'is-active': editor.isActive({ textAlign: 'right' }) }"
      title="Align right"
    >
      <Icon name="tabler:align-right"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().setTextAlign('justify').run()"
      :class="{ 'is-active': editor.isActive({ textAlign: 'justify' }) }"
      title="Align justify"
    >
      <Icon name="tabler:align-justified"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleBulletList().run()"
      :class="{ 'is-active': editor.isActive('bulletList') }"
      title="Bullet list"
    >
      <Icon name="tabler:list"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleOrderedList().run()"
      :class="{ 'is-active': editor.isActive('orderedList') }"
      title="Ordered list"
    >
      <Icon name="tabler:list-numbers"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().toggleTaskList().run()"
      :class="{ 'is-active': editor.isActive('taskList') }"
      title="Task list"
    >
      <Icon name="tabler:list-details"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().unsetAllMarks().run()"
      title="Clear formatting"
    >
      <Icon name="tabler:eraser"></Icon>
    </button>
    <button
      class="mr-2"
      title="Clear content"
      @click="editor.chain().focus().clearNodes().run()"
    >
      <Icon name="tabler:trash"></Icon>
    </button>
    <button
      class="mr-2"
      title="Hard break"
      @click="editor.chain().focus().setHardBreak().run()"
    >
      <Icon name="tabler:corner-down-right"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().setHorizontalRule().run()"
      title="Horizontal rule"
    >
      <Icon name="tabler:minus"></Icon>
    </button>
    <button
      class="mr-2"
      @click="editor.chain().focus().undo().run()"
      :disabled="!editor.can().chain().focus().undo().run()"
      title="Undo"
    >
      <Icon name="tabler:arrow-back"></Icon>
    </button>
    <button
      @click="editor.chain().focus().redo().run()"
      :disabled="!editor.can().chain().focus().redo().run()"
      title="Redo"
    >
      <Icon name="tabler:arrow-forward"></Icon>
    </button>
  </div>
  <TiptapBubbleMenu v-if="editor" :editor="editor" :keep-in-bounds="true">
    <div class="bg-white text-primary-ink border border-primary shadow-md p-1.5 rounded" v-if="editor">
      <button
        @click="editor.chain().toggleBold().run()"
        :disabled="!editor.can().chain().focus().toggleBold().run()"
        :class="{ 'is-active': editor.isActive('bold') }"
        title="Bold text"
        class="bubble-menu-button"
      >
        <Icon name="tabler:bold"></Icon>
      </button>
      <button
        @click="editor.chain().focus().toggleItalic().run()"
        :disabled="!editor.can().chain().focus().toggleItalic().run()"
        :class="{ 'is-active': editor.isActive('italic') }"
        title="Italic text"
        class="bubble-menu-button"
      >
        <Icon name="tabler:italic"></Icon>
      </button>
      <button
        @click="editor.chain().focus().toggleStrike().run()"
        :disabled="!editor.can().chain().focus().toggleStrike().run()"
        :class="{ 'is-active': editor.isActive('strike') }"
        title="Strike text"
        class="bubble-menu-button"
      >
        <Icon name="tabler:strikethrough"></Icon>
      </button>
      <button
        class="bubble-menu-button"
        @click="editor.chain().focus().toggleUnderline().run()"
        :class="{ 'is-active': editor.isActive('underline') }"
        title="Underline text"
      >
        <Icon name="tabler:underline"></Icon>
      </button>
      <button
        class="bubble-menu-button"
        @click="editor.chain().focus().toggleBlockquote().run()"
        :class="{ 'is-active': editor.isActive('blockquote') }"
        title="Blockquote text"
      >
        <Icon name="tabler:quote"></Icon>
      </button>

      <button
        @click="editor.chain().focus().toggleCode().run()"
        :disabled="!editor.can().chain().focus().toggleCode().run()"
        :class="{ 'is-active': editor.isActive('code') }"
        class="bubble-menu-button"
        title="Code text"
      >
        <Icon name="tabler:code"></Icon>
      </button>

      <button
        class="bubble-menu-button"
        @click="setLink"
        :class="{ 'is-active': editor.isActive('link') }"
        title="Set link"
      >
        <Icon name="tabler:link"></Icon>
      </button>
      <button
        class="bubble-menu-button"
        @click="editor.chain().focus().toggleCodeBlock().run()"
        :class="{ 'is-active': editor.isActive('codeBlock') }"
        title="Code block"
      >
        <Icon name="tabler:file-code"></Icon>
      </button>

      <button
        @click="addImage"
        title="Add image"
        v-if="allControls"
        class="bubble-menu-button"
      >
        <Icon name="tabler:file-type-png"></Icon>
      </button>
    </div>
  </TiptapBubbleMenu>
  <Modal
    size="sm"
    title="Add image to the article"
    footer-button-text="Add image"
    ref="modalToAddImageRef"
    @close="onClosedModalToAddImage"
  >
    <div class="flex flex-col">
      <Input
        label="Write the URL of the image"
        type="url"
        v-model="imageURL"
        inputId="modal-input-url-image"
        placeholder="https://example.com/image.png"
      ></Input>
    </div>
  </Modal>
  <Modal
    size="sm"
    title="Set link"
    footer-button-text="Add link"
    ref="modalToSetLinkRef"
    @close="onClosedModalToSetLink"
  >
    <div class="flex flex-col">
      <Input
        label="Write the URL of the link"
        type="url"
        v-model="linkURL"
        inputId="modal-input-url-link"
        placeholder="https://example.com"
      ></Input>
    </div>
  </Modal>
</template>
