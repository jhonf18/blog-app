<script setup lang="ts">
const { status, signOut } = useAuth();

const processingRequest = ref(false);

// TODO: Fixed problem of navigate to another page from here
const handleLogout = async () => {
  processingRequest.value = true;
  try {
    await signOut();
    navigateTo({ path: "/auth/login" }, { external: true });
  } catch (error) {
    console.log(error);
  } finally {
    processingRequest.value = false;
  }
};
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
      <button
        v-if="status === 'authenticated'"
        type="button"
        class="flex text-sm rounded-full focus:ring-4 focus:ring-gray-300"
        aria-expanded="false"
      >
        <span class="sr-only">Abrir menu de usuario</span>
        <span
          ref="dropdown-button-profile"
          class="w-9 h-9 rounded-full flex-none bg-secondary hover:bg-secondary-light transition-colors duration-150 flex items-center justify-center font-semibold text-white text-center"
        >
          JF
        </span>
      </button>
      <div class="hidden sm:block ml-4">
        <Button
          @click="handleLogout"
          :variant="'primary'"
          v-if="status === 'authenticated'"
          :loading="processingRequest"
        >
          Logout <Icon size="1.3rem" name="tabler:arrow-right"></Icon>
        </Button>
        <Button to="/auth/login" :variant="'primary'" v-else>
          Login <Icon size="1.3rem" name="tabler:arrow-right"></Icon>
        </Button>
      </div>
    </div>
  </header>
</template>
