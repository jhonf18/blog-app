<script lang="ts" setup>
definePageMeta({ auth: false });
</script>

<template>
  <div>About</div>
  <div class="flex max-w-xl mx-auto my-40">
    <SearchWithAutoComplete
      :items="[
        {
          title: '1 Curso javascript fundamentos desde cero hasta las bases',
          href: '/javascript',
        },
        { title: '2 nodejs', href: '/node' },
        { title: '3 typescript', href: '/typescript' },
        { title: '4 CSS', href: '/node' },
        { title: '5 Analysis', href: '/typescript' },
        { title: '6 Set Theory', href: '/typescript' },
        { title: '7 nodejs', href: '/node' },
        { title: '8 typescript', href: '/typescript' },
        { title: '9 CSS', href: '/node' },
        { title: '10 Analysis', href: '/typescript' },
        { title: '11 Set Theory', href: '/typescript' },
        { title: '12 typescript', href: '/typescript' },
        { title: '13 CSS', href: '/node' },
      ]"
    ></SearchWithAutoComplete>
  </div>
</template>
