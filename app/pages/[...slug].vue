<script setup lang="ts">
import StatusView from "~/views/StatusView.vue";

definePageMeta({ layout: "default" });

setResponseStatus(404);

const { t } = useLocale();

useSeoMeta({ title: () => t("Page not found") });
</script>

<template>
  <StatusView />
</template>
