export const useAppInformationStore = defineStore("appInformation", () => {
  const user = ref<{ name?: string; email?: string }>({});

  const updateUser = (newUser: { name?: string; email?: string }) => {
    user.value = newUser;
  };

  const getUserEmail = computed(() => {
    const emailSplit = user.value.email?.split("@") as string[];
    const username = emailSplit[0];
    const domain = emailSplit[1].split(".")[0];
    const tld = emailSplit[1].split(".")[1];

    return `${username} [at] ${domain} [dot] ${tld}`;
  });

  return { user, updateUser, getUserEmail };
});
