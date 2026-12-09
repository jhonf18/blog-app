<script setup lang="ts">
import { normalizeText } from "#imports";

interface Data {
  title: string;
  href: string;
}

interface Props {
  items: Data[];
  isAsync?: boolean;
  isInHeaderMobile?: boolean;
  placeholder?: string;
  clearAutoField?: boolean;
}

const { items, isAsync, isInHeaderMobile, placeholder, clearAutoField } =
  withDefaults(defineProps<Props>(), {
    items: [] as any,
    isAsync: false,
    isInHeaderMobile: false,
    placeholder: "Search...",
    clearAutoField: false,
  });

const search = ref("");
const isOpen = ref(false);
const isLoading = ref(false);
const results = ref<Data[]>([]);
const arrowCounter = ref(-1);
const ulContainerList = ref<HTMLInputElement | null>(null);
const inputSearch = ref<HTMLInputElement | null>(null);
const { push } = useRouter();

watch(
  () => items,
  (value, oldValue) => {
    if (value.length !== oldValue.length) {
      isLoading.value = false;
    }
  }
);

const handleClickOutside = () => {
  isOpen.value = false;
};

const emit = defineEmits(["selectedItem", "input"]);

const setResult = (result: Data) => {
  emit("selectedItem", result);
  search.value = clearAutoField ? "" : result.title;
  results.value = [];
  isOpen.value = false;
};

const filterResults = () => {
  const searchText = normalizeText(search.value.toLowerCase());
  results.value = items.filter((item: any) => {
    let searchBy = "title";
    const name = normalizeText(item[searchBy].toLocaleLowerCase());
    return name.includes(searchText);
  });
};

const onChange = (e: Event) => {
  search.value = (e.target as HTMLInputElement).value;

  if (search.value === "") {
    isOpen.value = false;
    results.value = [];
    return;
  }
  emit("input", search);

  if (isAsync) {
    isLoading.value = true;
  } else {
    arrowCounter.value = -1;
    filterResults();
    isOpen.value = true;
  }
};

const onArrowDown = () => {
  if (search.value === "") return;

  if (arrowCounter.value < results.value.length - 1) {
    arrowCounter.value = arrowCounter.value + 1;

    if (
      arrowCounter.value % 5 === 0 &&
      arrowCounter.value > 0 &&
      results.value.length > 4
    ) {
      if (ulContainerList.value)
        (
          ulContainerList.value.childNodes[
            arrowCounter.value + 1
          ] as HTMLElement
        ).scrollIntoView(true);
    }
  }
};

const onEnter = () => {
  if (arrowCounter.value === -1) return;

  isOpen.value = false;
  push({
    path: `${results.value[arrowCounter.value].href}`,
  });

  search.value = clearAutoField ? "" : results.value[arrowCounter.value].title;
};

const onArrowUp = (e: Event) => {
  if (search.value === "") return;

  e.preventDefault();

  if (arrowCounter.value === 0) {
    arrowCounter.value = -1;
  } else if (arrowCounter.value > 0) {
    arrowCounter.value = arrowCounter.value - 1;

    const counterValue = unref(arrowCounter);

    if (
      (counterValue + 1) % 5 === 0 &&
      arrowCounter.value >= 4 &&
      results.value.length > 4
    ) {
      if (ulContainerList.value)
        (
          ulContainerList.value.childNodes[
            arrowCounter.value - 3
          ] as HTMLElement
        ).scrollIntoView(true);
    } else if (arrowCounter.value < 4 && results.value.length > 3) {
      if (ulContainerList.value)
        ulContainerList.value.firstElementChild?.scrollIntoView(true);
    }
  }
};

const onEscape = () => {
  isOpen.value = false;
  if (inputSearch.value) inputSearch.value.blur();
};

const onFocus = () => {
  if (results.value.length !== 0) {
    isOpen.value = true;
  }
};
</script>

<template>
  <div
    v-click-outside="handleClickOutside"
    class="w-full bg-white"
    :class="{ relative: !isInHeaderMobile }"
  >
    <form class="relative">
      <Icon
        class="absolute top-2.5 left-3"
        size="1.5rem"
        name="tabler:search"
        color="#8a9099"
      />
      <label>
        <input
          ref="inputSearch"
          :value="search"
          type="search"
          class="pl-12 pr-10 py-2.5 text-base border border-gray-300 w-full rounded focus:outline-none focus:border-gray-400"
          :placeholder="placeholder"
          @input="onChange"
          @keydown.down="onArrowDown"
          @keydown.up="onArrowUp"
          @keydown.enter="onEnter"
          @keydown.prevent.esc="onEscape"
          @focus="onFocus"
        />
      </label>
      <Button
        class="absolute top-[0.6rem] right-3"
        variant="outline-secondary"
        @click="onEscape"
        size="xs"
      >
        Esc
      </Button>
    </form>
    <div
      v-show="isOpen"
      class="absolute z-50 left-0 w-full container-search-result top-10"
    >
      <ul
        v-show="isOpen"
        ref="ulContainerList"
        style="scroll-behavior: smooth"
        class="w-full max-h-full rounded-b bg-white border border-gray-200 overflow-y-auto scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-gray-200 scrollbar-track-gray-100"
      >
        <li
          v-for="(result, i) in results"
          :key="i"
          :ref="`item-result-${i}`"
          tabindex="1"
          class="text-sm cursor-pointer hover:bg-gray-100 focus:bg-gray-200"
          :class="{
            'is-active': i === arrowCounter,
          }"
          @click="setResult(result)"
        >
          <nuxt-link class="p-2 w-full block" :to="`${result.href}`">
            {{ result.title }}
          </nuxt-link>
        </li>
        <li
          v-if="results.length === 0 && !isLoading"
          class="p-6 text-center font-medium"
        >
          <span class="text-base">
            ¡Ops! We did not find results for
            <q class="font-bold">{{ search }}</q>
            <span> &#x1F615; </span>
          </span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="postcss">
.container-search-result {
  height: 180px;
}

.is-active {
  @apply bg-gray-300;
}
</style>
