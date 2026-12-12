<script setup lang="ts">
import type { IPostWithTotals } from "~/types/composables/IFetchPost";
import type Modal from "../common/Modal.vue";

const emit = defineEmits<{
  deletePost: [postId: string];
  setVisibility: [postId: string, visible: boolean];
}>();

let { posts = [] } = defineProps<{ posts: IPostWithTotals[] }>();

const ROUTES = {
  preview: "/admin/preview-post/",
  edit: "/admin/edit-post/",
};

type ISortKey =
  | "title"
  | "createdAt"
  | "totalViews"
  | "totalClaps"
  | "totalComments"
  | "totalShares";

const COLUMNS: { label: string; key?: ISortKey }[] = [
  { label: "Post Title", key: "title" },
  { label: "Tags" },
  { label: "Date", key: "createdAt" },
  { label: "Views", key: "totalViews" },
  { label: "Claps", key: "totalClaps" },
  { label: "Comments", key: "totalComments" },
  { label: "Shares", key: "totalShares" },
];

// The newest posts first, as the server sends them
const sort = ref<{ key: ISortKey; ascending: boolean }>({
  key: "createdAt",
  ascending: false,
});

// The second click on a column inverts its order. The texts start from A, the rest from the highest
const sortBy = (key: ISortKey): void => {
  sort.value = {
    key,
    ascending:
      sort.value.key === key ? !sort.value.ascending : key === "title",
  };
};

const sortedPosts = computed(() => {
  const { key, ascending } = sort.value;
  const direction = ascending ? 1 : -1;

  return [...posts].sort((first, second) => {
    const difference =
      key === "title" || key === "createdAt"
        ? first[key].localeCompare(second[key])
        : first[key] - second[key];

    return difference * direction;
  });
});

const modalDeletePostRef = ref<InstanceType<typeof Modal> | null>(null);
let post = ref<IPostWithTotals | null>(null);

const openModal = (postValue: IPostWithTotals) => {
  modalDeletePostRef.value?.open();
  post = ref(postValue);
};

const onCloseModalDelete = (from?: string) => {
  if (from && from == "button") emit("deletePost", post!.value!.id!);
};

const buttonTextModel = ref("Publish article");

const modalSetVisibilityPostRef = ref<InstanceType<typeof Modal> | null>(null);
const openModalSetVisibility = (postValue: IPostWithTotals) => {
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
        <th
          v-for="column in COLUMNS"
          :key="column.label"
          scope="col"
          class="py-3.5 px-2 first:pl-0"
          :aria-sort="
            column.key === sort.key
              ? sort.ascending
                ? 'ascending'
                : 'descending'
              : undefined
          "
        >
          <button
            v-if="column.key"
            type="button"
            class="flex items-center gap-1 uppercase font-bold hover:text-secondary"
            :title="`Sort by ${column.label.toLowerCase()}`"
            @click="sortBy(column.key)"
          >
            {{ column.label }}
            <Icon
              :name="
                column.key !== sort.key
                  ? 'tabler:selector'
                  : sort.ascending
                  ? 'tabler:chevron-up'
                  : 'tabler:chevron-down'
              "
              size="14"
            ></Icon>
          </button>
          <template v-else>{{ column.label }}</template>
        </th>
        <th scope="col" class="py-3.5 px-2">Public</th>
        <th scope="col" class="py-3.5 px-2 text-center">Preview</th>
        <th scope="col" class="py-3.5 px-2 text-center">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr v-if="!sortedPosts.length">
        <td :colspan="COLUMNS.length + 3" class="py-6 text-center">
          No posts found.
        </td>
      </tr>
      <tr class="border-b" v-for="post in sortedPosts" :key="post.id">
        <th
          scope="row"
          class="py-4 pr-2 min-w-[12rem] font-medium text-gray-900 whitespace-pre-wrap"
        >
          {{ post.title }}
        </th>
        <td class="py-4 px-2 text-gray-900">
          {{ post.tags.join(", ") }}
        </td>
        <td class="py-4 px-2 text-gray-900 whitespace-nowrap">
          {{ formatDate(post.createdAt) }}
        </td>
        <td class="py-4 px-2 text-gray-900">{{ post.totalViews }}</td>
        <td class="py-4 px-2 text-gray-900">{{ post.totalClaps }}</td>
        <td class="py-4 px-2 text-gray-900">{{ post.totalComments }}</td>
        <td class="py-4 px-2 text-gray-900">{{ post.totalShares }}</td>
        <td class="py-4 px-2 text-gray-900">
          <span
            class="cursor-pointer hover:text-secondary transition-colors duration-200"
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
        <td class="py-4 px-2 text-center">
          <nuxt-link
            title="Click to go to the preview of the post"
            :to="`${ROUTES.preview}${post.slug}`"
          >
            <Icon
              name="tabler:eye"
              size="20"
              class="hover:text-secondary transition-colors duration-200"
            ></Icon>
          </nuxt-link>
        </td>
        <td class="py-4 pl-2">
          <span class="flex justify-center w-full">
            <Button
              :to="`${ROUTES.edit}${post.slug}`"
              size="xs"
              variant="outline-secondary"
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
