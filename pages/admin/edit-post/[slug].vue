<script setup lang="ts">
import type Toast from "~/components/common/Toast.vue";

const route = useRoute();
const { getPostBySlug, updatePost } = useFetchPost();

const itemsBreadcrumb = reactive([
  { name: "Home", to: "/" },
  { name: "Manage posts", to: "/admin/manage-posts" },
  { name: "Edit post", current: true, to: "/" },
]);

let { post } = await getPostBySlug(route.params.slug as string, {
  server: true,
});

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Post Not Found",
  });
}

const defaultDataPostInput = {
  title: "",
  slug: "",
  ogImage: "",
  metadataDescription: "",
  content: '<h1 style="text-align: center">Blog title ...</h1>',
  tagsText: "",
  readingTimeText: "",
  visible: false,
};

let postInput = reactive(defaultDataPostInput);

Object.assign(postInput, post.value);
if (Array.isArray(post.value.tags)) {
  postInput.tagsText = post.value.tags.join(", ");
}
postInput.readingTimeText = String(post.value.readingTime);

const tags = computed(() =>
  postInput.tagsText
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
);

const processingRequest = ref(false);
const toast = reactive({
  text: "",
  type: "warning",
});
const toastRef = ref<InstanceType<typeof Toast> | null>(null);
const onUpdatePost = async () => {
  if (processingRequest.value) return;

  processingRequest.value = true;
  const { error } = await updatePost(post?.value?.id as string, {
    ...postInput,
    tags: tags.value,
    readingTime: parseReadingTime(postInput.readingTimeText),
  });

  if (error) {
    toast.text = error.message;
    toast.type = "error";
  } else {
    toast.text = "Post updated successfully!";
    toast.type = "success";
  }

  toastRef.value?.show();
  processingRequest.value = false;
};
</script>
<template>
  <div class="px-5">
    <Breadcrumb :items="itemsBreadcrumb"></Breadcrumb>
    <main class="px-2">
      <h1 class="text-center mt-5">Edit Post</h1>
      <div class="max-w-4xl mx-auto mt-5">
        <!-- Input principal information -->
        <div class="grid grid-cols-2 gap-3 gap-y-4 mb-4">
          <div>
            <Input
              label="Title"
              type="text"
              inputId="input-title-create-post"
              placeholder="Write a title for the post"
              size="md"
              v-model="postInput.title"
            >
            </Input>
          </div>
          <div>
            <Input
              label="Slug (URL)"
              type="text"
              inputId="input-slug-create-post"
              placeholder="/my-first-post"
              size="md"
              v-model="postInput.slug"
            >
            </Input>
          </div>
          <div>
            <Input
              label="URL image for social networks"
              type="url"
              inputId="input-og-image-create-post"
              placeholder="https://example.com/image.jpg"
              size="md"
              v-model="postInput.ogImage"
            >
            </Input>
          </div>
          <div>
            <Input
              label="Write a short description for the post"
              type="text"
              inputId="input-metadata-create-post"
              placeholder="Write a description for the post"
              size="md"
              v-model="postInput.metadataDescription"
            >
            </Input>
          </div>
        </div>
        <!-- Editor  -->
        <span class="font-medium text-sm mb-1 ml-1 text-gray-600">
          Write the content of the post
        </span>
        <Editor
          v-model="postInput.content"
          placeholder="Write once post awsome ..."
        ></Editor>

        <!-- Input tags -->
        <div class="grid grid-cols-2 gap-3 gap-y-4">
          <div>
            <Input
              label="Type the keywords for the post, separated by commas"
              type="text"
              inputId="input-tags-create-post"
              placeholder="Weak topology, algebraic topology, ..."
              size="md"
              v-model="postInput.tagsText"
            >
            </Input>
          </div>
          <div>
            <Input
              label="Reading time (minutes)"
              type="number"
              inputId="input-reading-time-create-post"
              placeholder="15"
              size="md"
              v-model="postInput.readingTimeText"
            >
            </Input>
          </div>
        </div>
        <div class="flex flex-row-reverse mt-5">
          <Button
            :loading="processingRequest"
            variant="secondary"
            @click="onUpdatePost"
            >Update post</Button
          >
        </div>
      </div>
    </main>
  </div>
  <Toast ref="toastRef" :text="toast.text" :type="toast.type"></Toast>
</template>
