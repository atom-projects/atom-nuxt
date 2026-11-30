<script setup lang="ts">
const { error } = provideThemeShell();
</script>

<template>
  <OfficialPage>
    <AppNotice :error="error" />

    <slot />
  </OfficialPage>
</template>
