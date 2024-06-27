<script setup lang="ts">
import type Modal from "~/components/common/Modal.vue";

const modalComponentRef = ref<InstanceType<typeof Modal> | null>(null);
const modalComponentRef2 = ref<InstanceType<typeof Modal> | null>(null);

const openModal = async () => {
  await modalComponentRef.value?.open();
};

const openNewModal = async () => {
  await modalComponentRef2.value?.open();
};

definePageMeta({ auth: false });
</script>

<template>
  <div>
    <Modal size="sm" title="First modal" ref="modalComponentRef">
      This is content for modal.

      <Button @click="openNewModal">Open new modal</Button>
    </Modal>
    <Modal size="md" title="Second modal" ref="modalComponentRef2">
      This is content for modal.
    </Modal>

    <Button @click="openModal">Open Modal</Button>

    <NuxtLink to="/admin/posts" class="link">Posts</NuxtLink>
  </div>
</template>
