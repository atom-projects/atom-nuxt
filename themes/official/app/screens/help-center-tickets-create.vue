<script setup lang="ts">
definePageMeta({ auth: true, support: "create" });

const { t } = useLocale();

useSeoMeta({ title: () => t("Help center") });
</script>

<template>
  <OfficialHelpTicketWorkspace :key="$route.path" />
</template>
