// Same limit as MAXIMUM_CLAPS_PER_USER in the server
export const MAX_CLAPS_PER_USER = 10;
// Clicks are grouped and sent as a single request after this time
const SEND_DELAY_MS = 1000;

// Claps of a post or a comment: optimistic update, grouped clicks and limit per user
export const useClapCounter = (
  // Claps saved in the server, one item per user
  claps: () => { userId: string; totalClaps: number }[],
  // Saves the new claps, updates what `claps` returns and shows the error if it fails
  send: (amount: number) => Promise<void>
) => {
  const { userId } = useAuth();

  // Claps already shown but not yet saved in the server
  const unsavedClaps = ref(0);
  // Part of the unsaved claps that has not been sent yet
  let pendingClaps = 0;
  let sendTimeout: ReturnType<typeof setTimeout> | null = null;

  const total = computed(
    () =>
      claps().reduce((sum, clap) => sum + clap.totalClaps, 0) +
      unsavedClaps.value
  );

  const myClaps = computed(
    () =>
      (claps().find((clap) => clap.userId === userId.value)?.totalClaps ?? 0) +
      unsavedClaps.value
  );

  const reachedLimit = computed(() => myClaps.value >= MAX_CLAPS_PER_USER);

  const sendPendingClaps = async (): Promise<void> => {
    if (sendTimeout) clearTimeout(sendTimeout);
    sendTimeout = null;

    const amount = pendingClaps;
    if (!amount) return;
    pendingClaps = 0;

    await send(amount);
    // If it failed, this undoes the optimistic update
    unsavedClaps.value -= amount;
  };

  const clap = (): void => {
    if (reachedLimit.value) return;

    unsavedClaps.value++;
    pendingClaps++;

    if (sendTimeout) clearTimeout(sendTimeout);
    sendTimeout = setTimeout(sendPendingClaps, SEND_DELAY_MS);
  };

  onBeforeUnmount(sendPendingClaps);

  return {
    total,
    myClaps,
    reachedLimit,
    clap,
  };
};
