<script setup lang="ts">
defineProps<{ box?: boolean }>();
</script>

<template>
  <div
    class="my-3 [&>*+*]:mt-3"
    :class="box ? 'rounded-[3px] bg-[#103960] p-3' : 'px-3'"
  >
    <slot />
  </div>
</template>
