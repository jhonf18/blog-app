<script setup lang="ts"></script>

<template>
  <header
    class="flex justify-between items-center p-3 min-w-full max-h-16 min-h-16"
  >
    <div>
      <nuxt-link to="/" class="text-xl font-bold">LogoType</nuxt-link>
    </div>
    <nav>
      <nuxt-link to="/" class="mr-5">Home</nuxt-link>
      <nuxt-link to="/about" class="mr-5">About</nuxt-link>
      <nuxt-link to="/posts">Blog</nuxt-link>
    </nav>
    <div>
      <nuxt-link to="/auth/login" class="mr-4">Login</nuxt-link>
      <nuxt-link to="/auth/register">Register</nuxt-link>
    </div>
  </header>
</template>
