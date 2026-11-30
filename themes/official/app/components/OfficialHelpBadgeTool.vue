<script setup lang="ts">
defineProps<{ label: string; icon: string; pressed?: boolean }>();
</script>

<template>
  <button
    type="button"
    :aria-pressed="pressed"
    class="inline-flex min-h-0 flex-1 items-center justify-center gap-2 rounded-[5px] border-2 border-solid px-3 py-2 text-sm leading-[1.2] font-normal whitespace-nowrap shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:brightness-100 active:translate-y-0.5 active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)]"
    :class="
      pressed
        ? 'border-[#ffea00] bg-[#ffb900] text-black hover:bg-[#ffd400] hover:text-black'
        : 'border-[#2a9cde] bg-[#0f7dbc] text-white hover:border-[#53bdf9] hover:bg-[#2a9cde] hover:text-white'
    "
  >
    <i :class="['fa-solid', icon]" aria-hidden="true"></i>
    {{ label }}
  </button>
</template>
