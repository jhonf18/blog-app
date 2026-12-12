<script setup lang="ts">
const { isSignedIn, user } = useUser();

// The navigation is shown in a menu in small screens
const menuOpen = ref(false);

const route = useRoute();
watch(
  () => route.fullPath,
  () => (menuOpen.value = false)
);
</script>

<template>
  <header class="relative">
    <div
      class="flex justify-between items-center p-3 min-w-full max-h-16 min-h-16"
    >
      <div>
        <nuxt-link to="/" class="text-xl font-bold">JPerez</nuxt-link>
      </div>
      <nav class="hidden sm:block text-gray-600">
        <ul class="flex">
          <li>
            <nuxt-link to="/" class="mr-5">Home</nuxt-link>
          </li>
          <li>
            <nuxt-link to="/about" class="mr-5">About</nuxt-link>
          </li>
          <li>
            <nuxt-link to="/blog" class="mr-5">Blog</nuxt-link>
          </li>
          <li>
            <nuxt-link to="/teaching" class="mr-5">Teaching</nuxt-link>
          </li>
          <li>
            <nuxt-link to="/projects">Projects</nuxt-link>
          </li>
        </ul>
      </nav>
      <div class="flex items-center">
        <SignedIn>
          <UserButton></UserButton>
        </SignedIn>
        <div class="hidden sm:block ml-4">
          <SignInButton mode="modal">
            <Button :variant="'primary'" v-if="!isSignedIn">
              Login <Icon size="1.3rem" name="tabler:arrow-right"></Icon>
            </Button>
          </SignInButton>
        </div>
        <button
          type="button"
          class="sm:hidden ml-3 p-1 rounded hover:bg-gray-100"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <Icon size="1.6rem" :name="menuOpen ? 'tabler:x' : 'tabler:menu-2'"></Icon>
        </button>
      </div>
    </div>

    <nav
      v-if="menuOpen"
      id="mobile-menu"
      class="sm:hidden absolute inset-x-0 top-full z-20 bg-white border-y border-gray-200 shadow-md text-gray-700"
    >
      <ul class="flex flex-col p-3">
        <li>
          <nuxt-link to="/" class="block px-2 py-3">Home</nuxt-link>
        </li>
        <li>
          <nuxt-link to="/about" class="block px-2 py-3">About</nuxt-link>
        </li>
        <li>
          <nuxt-link to="/blog" class="block px-2 py-3">Blog</nuxt-link>
        </li>
        <li>
          <nuxt-link to="/teaching" class="block px-2 py-3">Teaching</nuxt-link>
        </li>
        <li>
          <nuxt-link to="/projects" class="block px-2 py-3">Projects</nuxt-link>
        </li>
        <li v-if="!isSignedIn" class="pt-2">
          <SignInButton mode="modal">
            <Button variant="primary" size="md" class="w-full">
              Login <Icon size="1.3rem" name="tabler:arrow-right"></Icon>
            </Button>
          </SignInButton>
        </li>
      </ul>
    </nav>
  </header>
</template>
