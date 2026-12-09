import type { IPostCounters } from "~/types/composables/IFetchPost";

// Views and shares of a post, shared by all the components that show or count them
export const usePostCounters = (postId: string) => {
  const { addView, addShare } = useFetchPost();
  const counters = useState<IPostCounters | null>(
    `post-counters-${postId}`,
    () => null
  );
  const storageKey = `viewed-post-${postId}`;

  // The browser can block the storage, then every visit is counted
  const readStorage = (): string | null => {
    try {
      return sessionStorage.getItem(storageKey);
    } catch {
      return null;
    }
  };

  const writeStorage = (value: string): void => {
    try {
      sessionStorage.setItem(storageKey, value);
    } catch {}
  };

  const removeStorage = (): void => {
    try {
      sessionStorage.removeItem(storageKey);
    } catch {}
  };

  // Only for the browser. A post is counted once per session, so reloading does not add views
  const countView = async (): Promise<void> => {
    const stored = readStorage();

    if (stored !== null) {
      // The server has no route to only read the totals, so the ones of the first visit are shown
      if (stored) counters.value ??= JSON.parse(stored);
      return;
    }

    // Marked before the request, so it is not sent twice
    writeStorage("");
    const { counters: totals, error } = await addView(postId);

    // The reader does not need to know about this error. It is counted in the next visit
    if (error || !totals.value) {
      removeStorage();
      return;
    }

    counters.value = totals.value;
    writeStorage(JSON.stringify(totals.value));
  };

  const countShare = async (): Promise<void> => {
    const { counters: totals, error } = await addShare(postId);

    // The post was shared anyway, so the error is not shown
    if (error || !totals.value) return;

    counters.value = totals.value;
    // Only if the view was counted, otherwise the post would look as already viewed
    if (readStorage() !== null) writeStorage(JSON.stringify(totals.value));
  };

  return {
    counters,
    countView,
    countShare,
  };
};
