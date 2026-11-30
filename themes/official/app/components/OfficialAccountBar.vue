<script setup lang="ts">
defineProps<{ title: string; tabs: { label: string; path: string }[] }>();
</script>

<template>
  <div
    class="-mx-3 -mt-6 mb-6 bg-[#001726] shadow-[0_0_0_100vmax_#001726] [clip-path:inset(0_-100vmax)]"
  >
    <h1
      class="font-ubuntu-condensed m-0 px-3 pt-3 text-center text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)] min-[1199px]:text-left"
    >
      {{ title }}
    </h1>

    <OfficialTabs :tabs="tabs" />
  </div>
</template>
