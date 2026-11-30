<script setup lang="ts">
definePageMeta({ layout: false, authKind: "login" });

const { t } = useLocale();

const { hotel } = useOfficialBrand();

useSeoMeta({ title: () => hotel.value });
</script>

<template>
  <OfficialPage :title="t('Latest news')">
    <template #header>
      <OfficialHeader />
    </template>

    <OfficialNewsSection />
  </OfficialPage>
</template>
