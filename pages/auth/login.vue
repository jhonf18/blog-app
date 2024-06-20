<script setup lang="ts">
import { ref } from "vue";
import type Toast from "~/components/common/Toast.vue";
import { useAppInformationStore } from "~/stores/useAppInformationStore";

definePageMeta({
  auth: {
    auth: false,
    navigateAuthenticatedTo: "/",
  },
});

const route = useRoute();
const { signIn } = useAuth();
const email = ref("");
const password = ref("");
const loading = ref(false);
const toastComponentRef = ref<InstanceType<typeof Toast> | null>(null);
const toastText = ref("");
const showAlert = ref(false);

const store = useAppInformationStore();

if (route.query.from === "register") {
  showAlert.value = true;
}

const handleSubmit = async () => {
  loading.value = true;
  toastComponentRef.value!.hide();
  try {
    await signIn(
      {
        email: email.value,
        password: password.value,
      },
      {
        callbackUrl: "/",
        external: true,
      }
    );
  } catch (error: any) {
    loading.value = false;
    if (error.data && error.data.error)
      toastText.value = error.data.error.message;
    else toastText.value = "Error to login. Please try again.";

    toastComponentRef.value!.show();
  }
};
</script>

<template>
  <div class="flex justify-center items-center min-h-full-4rem">
    <div
      class="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow sm:p-6 md:p-8"
    >
      <Alert v-if="showAlert">
        <span v-if="!store.user.email || store.user.email.length < 3">
          Now login to your account.
        </span>
        <span v-else
          >Login to your account. Remember that your email is:
          {{ store.getUserEmail }}</span
        >
      </Alert>
      <form class="space-y-6" @submit.prevent="handleSubmit">
        <h5 class="text-xl font-semibold text-gray-900">Sign in</h5>
        <div>
          <label
            for="email"
            class="block mb-2 text-sm font-medium text-gray-900"
            >Your email</label
          >
          <input
            type="email"
            name="email"
            id="email"
            v-model="email"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="name@company.com"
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
            id="password"
            v-model="password"
            placeholder="••••••••"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            required
          />
        </div>
        <div class="flex items-start">
          <div class="flex items-start">
            <div class="flex items-center h-5">
              <input
                id="remember"
                type="checkbox"
                value=""
                class="w-4 h-4 border cursor-pointer border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300"
              />
            </div>
            <label for="remember" class="ms-2 text-sm font-medium text-gray-900"
              >Remember me</label
            >
          </div>
        </div>
        <Button
          variant="secondary"
          type="submit"
          size="block"
          :loading="loading"
        >
          Login to your account
        </Button>
        <div class="text-sm font-medium text-gray-500">
          Not registered?
          <nuxt-link to="/auth/register" class="link"
            >Create account
          </nuxt-link>
        </div>
      </form>
    </div>
  </div>
  <Teleport to="body">
    <Toast type="warning" ref="toastComponentRef" :text="toastText" />
  </Teleport>
</template>
