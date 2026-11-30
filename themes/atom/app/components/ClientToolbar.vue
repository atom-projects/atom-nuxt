<script setup lang="ts">
defineProps<{
  busy: boolean;
  fullscreen: boolean;
  onlineCount: number;
  flashRequested: boolean;
}>();

const emit = defineEmits<{ reload: []; fullscreen: [] }>();
</script>

<template>
  <ClientDefaultToolbar
    :busy="busy"
    :fullscreen="fullscreen"
    :online-count="onlineCount"
    :flash-requested="flashRequested"
    @reload="emit('reload')"
    @fullscreen="emit('fullscreen')"
  />
</template>
