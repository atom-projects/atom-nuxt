<script setup lang="ts">
defineProps<{ title: string }>();
</script>

<template>
  <aside
    class="mb-6 overflow-hidden rounded-[3px] bg-[#0b6395] px-3 py-6 leading-[1.4] last:mb-0 min-[532px]:px-6 [&_a]:text-white"
  >
    <h3
      class="font-ubuntu-condensed m-0 -mx-3 -mt-6 mb-3 bg-[#0e3955] px-3 py-1.5 text-2xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_#000] min-[532px]:-mx-6 min-[532px]:px-6"
    >
      {{ title }}
    </h3>

    <div class="mt-3 grid gap-3">
      <slot />
    </div>
  </aside>
</template>
