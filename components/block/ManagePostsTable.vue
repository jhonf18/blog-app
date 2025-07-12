<script setup lang="ts">
import type { IPost } from "~/types/composables/IFetchPost";
import type Modal from "../common/Modal.vue";

const emit = defineEmits<{
  deletePost: [postId: string];
  setVisibility: [postId: string, visible: boolean];
}>();

let { posts = [] } = defineProps<{ posts: IPost[] }>();

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", { dateStyle: "full" }).format(date);
}

const ROUTES = {
  preview: "/admin/preview-post/",
  edit: "/admin/edit-post/",
};

const modalDeletePostRef = ref<InstanceType<typeof Modal> | null>(null);
let post = ref<IPost | null>(null);

const openModal = (postValue: IPost) => {
  modalDeletePostRef.value?.open();
  post = ref(postValue);
};

const onCloseModalDelete = (from?: string) => {
  if (from && from == "button") emit("deletePost", post!.value!.id!);
};

const buttonTextModel = ref("Publish article");

const modalSetVisibilityPostRef = ref<InstanceType<typeof Modal> | null>(null);
const openModalSetVisibility = (postValue: IPost) => {
  modalSetVisibilityPostRef.value?.open();
  post = ref(postValue);
  buttonTextModel.value = postValue.visible
    ? "Hide article"
    : "Publish article";
};

const onCloseModalSetVisibility = (from?: string) => {
  if (from && from == "button")
    emit("setVisibility", post!.value!.id, !post!.value!.visible);
};
</script>

<template>
  <table class="w-full text-sm text-left rtl:text-right text-gray-500">
    <thead class="text-sm uppercase border-b border-t">
      <tr>
        <th scope="col" class="py-3.5 w-4/12">Post Title</th>
        <th scope="col" class="py-3.5 w-3/12">Tags</th>
        <th scope="col" class="py-3.5 w-2/12">Date</th>
        <th scope="col" class="py-3.5 w-1/12">Public</th>
        <th scope="col" class="py-3.5 text-center w-1/12">Preview</th>
        <th scope="col" class="py-3.5 text-center w-1/12">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr class="border-b" v-for="post in posts" :key="post.id">
        <th
          scope="row"
          class="py-4 font-medium text-gray-900 whitespace-pre-wrap"
        >
          {{ post.title }}
        </th>
        <td class="py-4 text-gray-900">
          {{ post.tags.join(", ") }}
        </td>
        <td class="py-4 text-gray-900">
          {{ formatDate(post.createdAt) }}
        </td>
        <td class="py-4 text-gray-900 pl-4">
          <span
            class="cursor-pointer hover:text-primary transition-colors duration-200"
            @click="openModalSetVisibility(post)"
            :title="
              post.visible
                ? 'This post is public for everyone'
                : 'This post is private, only you can see it'
            "
          >
            <Icon
              name="tabler:world"
              v-if="post.visible"
              size="20"
              class="text-green-600"
            ></Icon>
            <Icon
              name="tabler:lock"
              v-else
              size="20"
              class="text-yellow-600"
            ></Icon>
          </span>
        </td>
        <td class="py-4 text-center">
          <nuxt-link
            title="Click to go to the preview of the post"
            :to="`${ROUTES.preview}${post.slug}`"
          >
            <Icon
              name="tabler:eye"
              size="20"
              class="hover:text-primary transition-colors duration-200"
            ></Icon>
          </nuxt-link>
        </td>
        <td class="py-4">
          <span class="flex justify-center w-full">
            <Button
              :to="`${ROUTES.edit}${post.slug}`"
              size="xs"
              variant="outline-primary"
              class="mr-2"
            >
              Edit
            </Button>
            <Button @click="openModal(post)" size="xs" variant="outline-danger">
              Delete
            </Button>
          </span>
        </td>
      </tr>
    </tbody>
  </table>
  <Modal
    size="sm"
    footer-button-text="Delete post"
    ref="modalDeletePostRef"
    @close="onCloseModalDelete"
  >
    <div class="flex flex-col">
      <h3>Delete post</h3>
      <Alert variant="danger" class="mt-4">
        This action is irreversible and you will lose all the content of the
        post.
      </Alert>
      <p class="mt-2">
        Are you sure you want to delete the post
        <span class="font-semibold">{{ post?.title }}</span
        >?
      </p>
    </div>
  </Modal>
  <Modal
    size="sm"
    :footer-button-text="buttonTextModel"
    ref="modalSetVisibilityPostRef"
    @close="onCloseModalSetVisibility"
  >
    <div class="flex flex-col">
      <h3>{{ post?.visible ? "Hide article" : "Publish article" }}</h3>

      <p class="mt-4">
        This action will change the visibility of the post
        <span class="font-semibold"> {{ post?.title }} </span>. <br />
        <br />

        {{
          post?.visible
            ? "This post will be private and only you will be able to see it."
            : "This post will be public and anyone will be able to see it."
        }}
      </p>
    </div>
  </Modal>
</template>
