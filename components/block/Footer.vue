<script setup lang="ts">
import { profile } from "~/utils/content/profile";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="border-t border-gray-200 text-sm text-gray-500">
    <div
      class="max-w-screen-md mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3"
    >
      <p>© {{ year }} {{ profile.name }}</p>
      <nav aria-label="Footer">
        <ul class="flex gap-5">
          <li>
            <nuxt-link to="/privacy" class="hover:text-gray-900">Privacy</nuxt-link>
          </li>
          <li>
            <nuxt-link to="/help" class="hover:text-gray-900">Help</nuxt-link>
          </li>
          <li>
            <!-- A server route, not a page of the router -->
            <a href="/rss.xml" class="hover:text-gray-900">RSS</a>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>
