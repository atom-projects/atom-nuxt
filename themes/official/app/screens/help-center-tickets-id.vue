<script setup lang="ts">
definePageMeta({
  layout: "default",
  alias: ["/help-center/tickets/show/:id"],
  auth: true,
  support: "ticket",
});

const { t } = useLocale();

useSeoMeta({ title: () => t("Help center") });
</script>

<template>
  <OfficialHelpTicketWorkspace :key="$route.path" />
</template>
