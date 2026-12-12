<script setup lang="ts">
const route = useRoute();
const requestUrl = useRequestURL();

const course = getCourseBySlug(route.params.slug as string);

if (!course) {
  // Fatal, so the error page is also shown when navigating in the browser
  throw createError({
    statusCode: 404,
    statusMessage: "Course Not Found",
    fatal: true,
  });
}

const breadcrumbItems = [
  { name: "Home", to: "/" },
  { name: "Teaching", to: "/teaching" },
  { name: course.title, to: `/teaching/${course.slug}`, current: true },
];
const materialGroups = groupMaterialsByType(course);

// Address of the course for the search engines, with the same format of the sitemap
const siteUrl = (useSiteConfig().url || requestUrl.origin).replace(/\/$/, "");
const canonicalUrl = `${siteUrl}/teaching/${course.slug}/`;
const title = `${course.title} (${course.institution})`;

useSeoMeta({
  title,
  ogTitle: title,
  description: course.description,
  ogDescription: course.description,
  ogUrl: canonicalUrl,
});
useHead({ link: [{ rel: "canonical", href: canonicalUrl }] });
</script>

<template>
  <main v-if="course" class="max-w-screen-md mx-auto px-4 my-8 sm:my-16">
    <Breadcrumb :items="breadcrumbItems" class="mb-8"></Breadcrumb>
    <h1 class="text-2xl sm:text-3xl font-bold mb-2">{{ course.title }}</h1>
    <p class="mb-4 text-sm font-semibold uppercase text-secondary">
      {{ course.institution }}
    </p>
    <p class="text-gray-600 mb-6 sm:mb-8">{{ course.description }}</p>
    <p
      v-if="!materialGroups.length"
      class="py-10 text-center text-gray-500 border-t border-gray-200"
    >
      The materials of this course will be published soon.
    </p>
    <section
      v-for="group in materialGroups"
      :key="group.type"
      class="py-6 border-t border-gray-200"
    >
      <h2 class="text-lg font-bold mb-4">{{ group.label }}</h2>
      <CourseMaterialList :materials="group.materials"></CourseMaterialList>
    </section>
  </main>
</template>
