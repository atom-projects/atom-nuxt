<script setup lang="ts">
const props = defineProps<{ tabs: { label: string; path: string }[] }>();

const { t } = useLocale();

const route = useRoute();

const open = ref(false);

const active = computed(
  () =>
    props.tabs.find((tab) => tab.path === route.path) ||
    [...props.tabs]
      .reverse()
      .find((tab) => route.path.startsWith(`${tab.path}/`)) ||
    props.tabs[0],
);

watch(
  () => route.fullPath,
  () => {
    open.value = false;
  },
);
</script>

<template>
  <nav class="block bg-[#001726] uppercase">
    <div class="mx-auto max-w-[1200px] px-3">
      <button
        type="button"
        class="flex h-[50px] w-full items-center justify-center rounded-none border-0 bg-transparent p-0 text-base font-normal text-white uppercase hover:brightness-100 min-[1199px]:hidden"
        :aria-expanded="open"
        @click="open = !open"
      >
        <span class="relative pr-6 text-right leading-[22px]">
          {{ t(active?.label || "") }}
          <span
            class="official-sprite absolute top-1/2 right-0 -mt-[9px] block size-[18px] transition-transform duration-300 [--sprite-2x:-431px_-297px] [--sprite:-212px_-612px]"
            :class="{ 'rotate-180': open }"
            aria-hidden="true"
          ></span>
        </span>
      </button>

      <ul
        class="m-0 list-none overflow-hidden p-0 transition-[max-height] duration-150 ease-out min-[1199px]:flex min-[1199px]:max-h-[50px] min-[1199px]:items-center min-[1199px]:justify-start"
        :class="open ? 'max-h-[400px]' : 'max-h-0'"
      >
        <li
          v-for="tab in tabs"
          :key="tab.path"
          class="flex h-[50px] items-center min-[1199px]:[&:not(:last-child)]:after:mx-6 min-[1199px]:[&:not(:last-child)]:after:inline-block min-[1199px]:[&:not(:last-child)]:after:h-[1em] min-[1199px]:[&:not(:last-child)]:after:w-0.5 min-[1199px]:[&:not(:last-child)]:after:bg-[#406180] min-[1199px]:[&:not(:last-child)]:after:align-text-bottom min-[1199px]:[&:not(:last-child)]:after:content-['']"
        >
          <NuxtLink
            :to="tab.path"
            class="block w-full text-base leading-[50px] whitespace-nowrap text-white hover:text-[#406180]"
          >
            {{ t(tab.label) }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </nav>
</template>
