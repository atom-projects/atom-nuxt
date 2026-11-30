<script setup lang="ts">
definePageMeta({ auth: true, support: "ticket", edit: true });

const { t } = useLocale();

useSeoMeta({ title: () => t("Help center") });
</script>

<template>
  <OfficialHelpTicketWorkspace :key="$route.path" />
</template>
