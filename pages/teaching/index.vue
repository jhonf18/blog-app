<script setup lang="ts">
import { courses } from "~/utils/content/courses";

const description =
  "Material of the courses I have taught: past exams, exercise lists and notes.";
const institutions = groupCoursesByInstitution(courses);

useSeoMeta({
  title: "Teaching",
  ogTitle: "Teaching",
  description,
  ogDescription: description,
});
</script>

<template>
  <main class="max-w-screen-md mx-auto px-4 my-8 sm:my-16">
    <h1 class="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Teaching</h1>
    <p class="text-gray-600 mb-6 sm:mb-8">{{ description }}</p>
    <p
      v-if="!institutions.length"
      class="py-10 text-center text-gray-500 border-t border-gray-200"
    >
      The course materials will be published soon.
    </p>
    <section
      v-for="group in institutions"
      :key="group.institution"
      class="py-6 border-t border-gray-200"
    >
      <h2 class="text-lg font-bold mb-4">{{ group.institution }}</h2>
      <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <li v-for="course in group.courses" :key="course.slug">
          <CourseCard :course="course"></CourseCard>
        </li>
      </ul>
    </section>
  </main>
</template>
