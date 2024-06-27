<script lang="ts" setup>
import type Toast from "~/components/common/Toast.vue";
import { useAppInformationStore } from "~/stores/useAppInformationStore";
import type { IToast } from "~/types/components/IToast";

definePageMeta({
  auth: {
    auth: false,
    navigateAuthenticatedTo: "/",
  },
});

const { $api } = useNuxtApp();

let userInput = reactive({
  name: "",
  email: "",
  password: "",
});

const processingRequest = ref(false);
const toast = reactive<IToast>({
  text: "",
  type: "warning",
});
const toastRef = ref<InstanceType<typeof Toast> | null>(null);

const store = useAppInformationStore();

const resetForm = () => {
  userInput = {
    name: "",
    email: "",
    password: "",
  };
};

const handleSubmit = async () => {
  if (processingRequest.value) return;
  processingRequest.value = true;
  const { data: user, error } = await $api.authentication.registerUser(
    {
      server: false,
    },
    userInput
  );

  if (error) toast.text = error.message;

  if (user.value?.success) {
    const NAVIGATE_TO_TIMEOUT = 3;

    toast.text = "User created successfully! Now login to your account.";
    toast.type = "success";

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
    }, NAVIGATE_TO_TIMEOUT * 1000);
  }

  processingRequest.value = false;
  toastRef.value!.show();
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
            v-model="userInput.name"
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
            v-model="userInput.email"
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
            v-model="userInput.password"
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
          :loading="processingRequest"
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
  <Toast :type="toast.type" ref="toastRef" :text="toast.text" />
</template>
