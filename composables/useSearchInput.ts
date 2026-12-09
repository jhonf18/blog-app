const SEARCH_DELAY_MS = 300;

// Text of a search input that is kept in the URL, written some time after the last key
export const useSearchInput = (
  urlSearch: () => string,
  writeUrl: (text: string) => void
) => {
  const search = ref(urlSearch());
  // Last text written in the URL by the input
  let appliedSearch = search.value.trim();
  let searchTimer: ReturnType<typeof setTimeout> | undefined;

  const cancelSearch = (): void => clearTimeout(searchTimer);

  const applySearch = (): void => {
    cancelSearch();

    const text = search.value.trim();
    if (text === urlSearch()) return;

    appliedSearch = text;
    writeUrl(text);
  };

  const onSearch = (value: string): void => {
    search.value = value;
    cancelSearch();
    searchTimer = setTimeout(applySearch, SEARCH_DELAY_MS);
  };

  // Updates the input when the URL changes by other means (back button or links)
  watch(urlSearch, (value) => {
    if (value === appliedSearch) return;

    cancelSearch();
    appliedSearch = value;
    search.value = value;
  });

  // A pending search must not take the user back to the page
  onBeforeRouteLeave(cancelSearch);
  onBeforeUnmount(cancelSearch);

  return {
    search,
    onSearch,
    applySearch,
  };
};
