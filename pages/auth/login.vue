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

let userInput = reactive({
  email: "",
  password: "",
});

const processingRequest = ref(false);
const toastComponentRef = ref<InstanceType<typeof Toast> | null>(null);
const toastText = ref("");
const showAlert = ref(false);
const remeberMe = ref(false);

const store = useAppInformationStore();

if (route.query.from === "register") {
  showAlert.value = true;
}

const handleSubmit = async () => {
  processingRequest.value = true;
  toastComponentRef.value!.hide();
  try {
    if (remeberMe.value)
      localStorage.setItem("user.login.email", userInput.email);

    await signIn(userInput, {
      callbackUrl: "/",
      external: true,
    });
  } catch (error: any) {
    processingRequest.value = false;
    if (error.data && error.data.error)
      toastText.value = error.data.error.message;
    else toastText.value = "Error to login. Please try again.";

    toastComponentRef.value!.show();
    localStorage.removeItem("user.login.email");
  }
};

const emailIsSaved = ref(false);
const emailSaved = ref("");

onBeforeMount(async () => {
  const email = localStorage.getItem("user.login.email");
  if (email) {
    emailIsSaved.value = true;
    emailSaved.value = email;
    userInput.email = email;
  }
});

const emailWithBrackets = computed(() => {
  const emailSplit = emailSaved.value.split("@") as string[];
  const username = emailSplit[0];
  const domain = emailSplit[1].split(".")[0];
  const tld = emailSplit[1].split(".")[1];

  return `${username} [at] ${domain} [dot] ${tld}`;
});

const loginWithAnotherEmail = () => {
  emailIsSaved.value = false;
  emailSaved.value = "";
  userInput.email = "";
  localStorage.removeItem("user.login.email");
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
        <div class="space-y-4">
          <div>
            <Input
              v-if="!emailIsSaved"
              label="Your email"
              type="email"
              name="email"
              input-id="email"
              v-model="userInput.email"
              placeholder="sheldon@cooper.com"
              :required="true"
            />
            <Alert v-if="emailIsSaved" class="mb-4">
              You are going to login with your email
              <span class="font-bold"> {{ emailWithBrackets }} </span>. <br />
              If you want to login with another email, please click
              <span
                @click="loginWithAnotherEmail"
                class="text-blue-600 hover:underline cursor-pointer"
                >here </span
              >.
            </Alert>
          </div>
          <div>
            <Input
              label="Your password"
              type="password"
              name="password"
              input-id="password"
              v-model="userInput.password"
              placeholder="••••••••"
              :required="true"
            />
          </div>
        </div>
        <div class="flex items-start" v-if="!emailIsSaved">
          <div class="flex items-center h-5">
            <input
              id="remember"
              type="checkbox"
              name="remember"
              v-model="remeberMe"
              value=""
              class="w-4 h-4 border cursor-pointer border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300"
            />
          </div>
          <label for="remember" class="ms-2 text-sm font-medium"
            >Remember me</label
          >
        </div>
        <Button
          variant="secondary"
          type="submit"
          size="block"
          :loading="processingRequest"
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
  <Toast type="warning" ref="toastComponentRef" :text="toastText" />
</template>
