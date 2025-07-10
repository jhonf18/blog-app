<script setup lang="ts">
const { isSignedIn, user } = useUser();
</script>

<template>
  <header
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
          <nuxt-link to="/posts">Blog</nuxt-link>
        </li>
      </ul>
    </nav>
    <div class="flex">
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
    </div>
  </header>
</template>
