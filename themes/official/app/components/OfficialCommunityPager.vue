<script setup lang="ts">
defineProps<{ page: number; last: number; busy?: boolean }>();

const emit = defineEmits<{ go: [page: number] }>();

const { t } = useLocale();

const link =
  "font-ubuntu-condensed relative m-0 inline-block border-0 bg-transparent p-0 text-xl leading-7 font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)] hover:bg-transparent hover:brightness-100 disabled:opacity-40";
</script>

<template>
  <nav v-if="last > 1" class="mt-6 flow-root" :aria-label="t('Pages')">
    <button
      v-if="page > 1"
      type="button"
      :class="link"
      class="float-left pl-[22px]"
      :disabled="busy"
      @click="emit('go', page - 1)"
    >
      <span
        class="official-sprite absolute top-1/2 left-0 -mt-[11px] block h-[22px] w-4 [--sprite-2x:-590px_-415px] [--sprite:-378px_-286px]"
        aria-hidden="true"
      ></span>
      {{ t("Newer") }}
    </button>

    <button
      v-if="page < last"
      type="button"
      :class="link"
      class="float-right pr-[22px] text-right"
      :disabled="busy"
      @click="emit('go', page + 1)"
    >
      {{ t("Older") }}
      <span
        class="official-sprite absolute top-1/2 right-0 -mt-[11px] block h-[22px] w-4 [--sprite-2x:-22px_-553px] [--sprite:-920px_-878px]"
        aria-hidden="true"
      ></span>
    </button>
  </nav>
</template>
