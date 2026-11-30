<script setup lang="ts">
defineProps<{ title?: string }>();

const { tabs } = useOfficialSections();
</script>

<template>
  <div
    class="official-page font-ubuntu flex min-h-screen min-w-[320px] flex-col bg-[#0c3a65] text-base leading-[1.4] text-[#7ecaee] [font-synthesis:weight_style]"
  >
    <div
      class="w-full flex-[1_0_auto] overflow-hidden bg-[linear-gradient(135deg,#15507c,#0c3a65)] bg-fixed bg-no-repeat"
    >
      <slot name="header">
        <OfficialHeaderSmall />
      </slot>

      <slot name="tabs">
        <OfficialTabs v-if="tabs.length > 1" :tabs="tabs" />
      </slot>

      <main class="relative mx-auto my-6 max-w-[1200px] px-3">
        <h1
          v-if="title"
          class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
        >
          {{ title }}
        </h1>

        <slot />
      </main>
    </div>

    <OfficialFooter />

    <OfficialAppModal />
  </div>
</template>
