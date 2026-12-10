<script setup lang="ts">
import { profile } from "~/utils/content/profile";
import { projects } from "~/utils/content/projects";

const LATEST_POSTS = 3;
const FEATURED_PROJECTS = 2;

useSeoMeta({
  ogTitle: profile.name,
  description: profile.introduction,
  ogDescription: profile.introduction,
});

const { getAllPosts } = useFetchPost();

// If they cannot be loaded, the section is not shown
const { data: latestPosts } = await useAsyncData("latest-posts", async () => {
  const { posts } = await getAllPosts({ limit: LATEST_POSTS }, true);

  return posts.value;
});

const featuredProjects = projects.slice(0, FEATURED_PROJECTS);

// Off until the blog has posts and readers. Turn on with NUXT_PUBLIC_SHOW_MOST_READ=true
const showMostRead = useRuntimeConfig().public.showMostRead === true;
</script>

<template>
  <main>
    <section class="max-w-screen-md mx-auto px-4 my-8 sm:my-16">
      <p class="text-sm font-semibold uppercase text-secondary">
        {{ profile.headline }}
      </p>
      <h1 class="mt-2 text-3xl sm:text-5xl font-bold">
        Hi, I'm {{ profile.name }}
      </h1>
      <p class="mt-4 sm:text-lg text-gray-600">{{ profile.introduction }}</p>
      <div class="flex flex-wrap items-center gap-3 mt-6">
        <Button to="/blog" variant="primary">
          Read the blog
          <Icon size="1.1rem" name="tabler:arrow-right" class="ml-1"></Icon>
        </Button>
        <Button to="/about" variant="outline">About me</Button>
        <ProfileLinks></ProfileLinks>
      </div>
    </section>

    <section v-if="latestPosts?.length" class="container mx-auto p-4 mb-8">
      <div class="max-w-5xl mx-auto flex items-center justify-between mb-4">
        <h2>Latest posts</h2>
        <nuxt-link to="/blog" class="link text-sm">See all</nuxt-link>
      </div>
      <div class="grid grid-cols-1 gap-6 sm:gap-8">
        <PostCard
          v-for="post in latestPosts"
          :key="post.id"
          :post="post"
        ></PostCard>
      </div>
    </section>

    <MostReadPosts v-if="showMostRead"></MostReadPosts>

    <section
      v-if="featuredProjects.length"
      class="max-w-screen-md mx-auto px-4 mb-12 sm:mb-20"
    >
      <div class="flex items-center justify-between mb-4">
        <h2>Projects</h2>
        <nuxt-link to="/projects" class="link text-sm">See all</nuxt-link>
      </div>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <li v-for="project in featuredProjects" :key="project.title">
          <ProjectCard :project="project"></ProjectCard>
        </li>
      </ul>
    </section>
  </main>
</template>
