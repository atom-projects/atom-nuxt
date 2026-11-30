<script setup lang="ts">
const { t } = useLocale();

const { hotel } = useOfficialBrand();
</script>

<template>
  <NuxtLink
    to="/game/nitro"
    class="font-ubuntu fixed right-[calc(1.5rem+40px)] bottom-6 z-50 box-border flex h-[40px] items-center rounded-l-[5px] border-2 border-r border-solid border-[#ffea00] bg-[#ffb900] px-4 text-sm leading-none text-black uppercase drop-shadow-[-1px_4px_0_rgba(0,0,0,0.3)] before:absolute before:-top-0.5 before:-right-[41px] before:block before:border-[20px] before:border-solid before:border-transparent before:border-l-[#ffea00] before:content-[''] after:absolute after:top-0 after:-right-9 after:block after:border-[18px] after:border-solid after:border-transparent after:border-l-[#ffb900] after:content-[''] hover:border-[#fffd70] hover:bg-[#ffd400] hover:text-black hover:before:border-l-[#fffd70] hover:after:border-l-[#ffd400] active:translate-y-0.5 active:drop-shadow-[-1px_2px_0_rgba(0,0,0,0.3)]"
  >
    <span class="relative pr-[27px]">
      {{ t("Return to :hotel", { hotel }) }}
      <span
        class="official-sprite absolute top-1/2 right-0 -mt-[13px] block h-[26px] w-[21px] [--sprite-2x:-232px_-461px] [--sprite:-1188px_-1084px]"
        aria-hidden="true"
      ></span>
    </span>
  </NuxtLink>
</template>
