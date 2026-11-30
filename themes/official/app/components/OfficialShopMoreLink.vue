<script setup lang="ts">
defineProps<{ to: string; label: string }>();
</script>

<template>
  <NuxtLink
    :to="to"
    class="font-ubuntu-condensed relative inline-block pr-[29px] text-xl leading-7 text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)] hover:text-white"
  >
    {{ label }}
    <span
      class="official-sprite absolute top-1/2 right-0 -mt-[11px] block h-[22px] w-[23px] [--sprite-2x:-254px_-461px] [--sprite:-527px_-359px]"
      aria-hidden="true"
    ></span>
  </NuxtLink>
</template>
