<script setup lang="ts">
const { status, signOut } = useAuth();

const handleLogout = async () => {
  try {
    await signOut();
    navigateTo("/auth/login");
  } catch (error) {
    console.log(error);
  }
};
</script>

<template>
  <header
    class="flex justify-between items-center p-3 min-w-full max-h-16 min-h-16"
  >
    <div>
      <nuxt-link to="/" class="text-xl font-bold">LogoType</nuxt-link>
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
    <div class="hidden sm:block">
      <Button
        @click="handleLogout"
        :variant="'primary'"
        v-if="status === 'authenticated'"
      >
        Logout <Icon size="1.3rem" name="tabler:arrow-right"></Icon>
      </Button>
      <Button to="/auth/login" :variant="'primary'" v-else>
        Login <Icon size="1.3rem" name="tabler:arrow-right"></Icon>
      </Button>
    </div>
  </header>
</template>
