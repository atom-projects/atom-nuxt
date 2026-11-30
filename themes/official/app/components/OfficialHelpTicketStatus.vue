<script setup lang="ts">
defineProps<{ open: boolean }>();

const { t } = useLocale();
</script>

<template>
  <span
    class="inline-block rounded-[3px] px-2 py-0.5 text-xs leading-[1.4] whitespace-nowrap text-white uppercase"
    :class="open ? 'bg-[#00813e]' : 'bg-[#406180]'"
  >
    {{ t(open ? "Open" : "Closed") }}
  </span>
</template>
