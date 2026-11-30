<template>
  <div class="flex flex-col gap-6 min-[959px]:flex-row min-[959px]:items-start">
    <div class="min-w-0 flex-1">
      <slot />
    </div>

    <div v-if="$slots.aside" class="w-full shrink-0 min-[959px]:w-[304px]">
      <slot name="aside" />
    </div>
  </div>
</template>
