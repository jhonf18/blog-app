<script setup lang="ts">
const { $api } = useNuxtApp();

const itemsBreadcrumb = reactive([
  { name: "Home", to: "/" },
  { name: "Manage posts", to: "/admin/manage-posts" },
  { name: "Create", current: true, to: "/" },
]);

const defaultDataPostInput = {
  title: "",
  slug: "",
  ogImage: "",
  metadata: "",
  content: '<h1 style="text-align: center">Blog title ...</h1>',
  tags: [],
  tagsText: "",
  visible: false,
};

let postInput = reactive(defaultDataPostInput);

const createPost = async () => {
  const { post, error } = await $api.postCreateModule.createPost(
    {
      server: false,
    },
    postInput
  );

  if (error) {
    // TODO: Handler error
    return;
  }

  if (post) {
    resetInput();
    navigateTo("/admin/manage-posts");
  }
};

const resetInput = () => {
  postInput = reactive(defaultDataPostInput);
};
</script>

<template>
  <div class="px-5">
    <Breadcrumb :items="itemsBreadcrumb"></Breadcrumb>
    <main class="px-2">
      <h1 class="text-center mt-5">Create Post</h1>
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
              type="url"
              inputId="input-metadata-create-post"
              placeholder="Write a description for the post, this will be used for improve SEO"
              size="md"
              v-model="postInput.metadata"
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
              label="Write keywords for the post"
              type="text"
              inputId="input-tags-create-post"
              placeholder="Weak topology, algebraic topology, ..."
              size="md"
              v-model="postInput.tagsText"
            >
            </Input>
          </div>
        </div>
        <div class="flex flex-row-reverse mt-5">
          <Button variant="secondary" @click="createPost"> Create post </Button>
        </div>
      </div>
    </main>
  </div>
</template>
