<script lang="ts" setup>
import type Toast from "~/components/common/Toast.vue";
import { useAppInformationStore } from "~/stores/useAppInformationStore";

definePageMeta({
  auth: {
    auth: false,
    navigateAuthenticatedTo: "/",
  },
});

const { $api } = useNuxtApp();

const name = ref("");
const email = ref("");
const password = ref("");
const loading = ref(false);
const toastText = ref("");
const toastComponentRef = ref<InstanceType<typeof Toast> | null>(null);
const toastType = ref("warning");

const store = useAppInformationStore();

const resetForm = () => {
  name.value = "";
  email.value = "";
  password.value = "";
};

const handleSubmit = async () => {
  loading.value = true;
  const { data: user, error } = await $api.authentication.registerUser(
    {
      server: false,
    },
    {
      name: name.value,
      email: email.value,
      password: password.value,
    }
  );

  if (error) {
    if (error.value && error.value.data) {
      toastText.value = error.value.data.error.message;
    } else {
      toastText.value = "Error to create user. Please try again.";
    }

    toastComponentRef.value!.show();
    loading.value = false;
  }

  if (user.value?.success) {
    toastText.value = "User created successfully! Now login to your account.";
    toastType.value = "success";
    toastComponentRef.value!.show();

    loading.value = false;

    resetForm();

    store.updateUser({
      name: user.value?.result.data.user.name,
      email: user.value?.result.data.user.email,
    });

    setTimeout(() => {
      navigateTo({
        path: "/auth/login",
        query: {
          from: "register",
        },
      });
    }, 3000);
  }
};
</script>

<template>
  <div class="flex justify-center items-center min-h-full-4rem">
    <div
      class="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow sm:p-6 md:p-8"
    >
      <form class="space-y-6" @submit.prevent="handleSubmit">
        <h5 class="text-xl font-semibold text-gray-900">Sign up</h5>
        <div>
          <label for="name" class="block mb-2 text-sm font-medium text-gray-900"
            >Your name</label
          >
          <input
            type="name"
            name="name"
            v-model="name"
            id="name"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="Sheldon Cooper"
            required
          />
        </div>
        <div>
          <label
            for="email"
            class="block mb-2 text-sm font-medium text-gray-900"
            >Your email</label
          >
          <input
            type="email"
            name="email"
            v-model="email"
            id="email"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="sheldon@cooper.com"
            required
          />
        </div>
        <div>
          <label
            for="password"
            class="block mb-2 text-sm font-medium text-gray-900"
            >Your password</label
          >
          <input
            type="password"
            name="password"
            v-model="password"
            id="password"
            placeholder="••••••••"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            required
          />
        </div>
        <Button
          variant="secondary"
          type="submit"
          size="block"
          :loading="loading"
        >
          Create an account
        </Button>
        <div class="text-sm font-medium text-gray-500">
          Do you already have an account?
          <nuxt-link to="/auth/login" class="link"
            >Login to your account
          </nuxt-link>
        </div>
      </form>
    </div>
  </div>
  <Teleport to="body">
    <Toast :type="toastType" ref="toastComponentRef" :text="toastText" />
  </Teleport>
</template>
