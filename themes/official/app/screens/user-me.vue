<script setup lang="ts">
definePageMeta({ layout: false, auth: true, alias: ["/me"] });

const { t } = useLocale();

const { session } = useSession();

const { hotel } = useOfficialBrand();

const { open, welcome } = useOfficialAppModal();

useSeoMeta({ title: () => hotel.value });

onMounted(() => {
  if (welcome.value) {
    welcome.value = false;

    open.value = !!session.bootstrap.clients?.air_enabled;
  }
});
</script>

<template>
  <OfficialPage :title="t('Latest news')">
    <OfficialNewsSection />
  </OfficialPage>
</template>
