<script setup lang="ts">
definePageMeta({ authKind: "forgot" });

const { t } = useLocale();

const { session } = useSession();

useSeoMeta({ title: () => t("Forgot your password?") });
</script>

<template>
  <OfficialAccountAuth v-if="session.user" />
</template>
