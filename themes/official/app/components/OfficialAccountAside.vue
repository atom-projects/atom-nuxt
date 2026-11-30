<script setup lang="ts">
const { t } = useLocale();
</script>

<template>
  <div>
    <OfficialBox :title="t('Safety tips')">
      {{ t("Protect yourself with awareness! Learn how to") }}
      <NuxtLink to="/help-center/rules">{{
        t("stay safe in the hotel")
      }}</NuxtLink>.
    </OfficialBox>

    <OfficialBox :title="t('Need help?')">
      {{ t("Learn how to help yourself or how to get help in our") }}
      <NuxtLink to="/help-center">{{ t("Help center") }}</NuxtLink>.

      <span class="mt-3 block">
        {{ t("If you can't find an answer there, you can") }}
        <NuxtLink to="/help-center/tickets/create">{{
          t("send a ticket to our staff")
        }}</NuxtLink>.
      </span>
    </OfficialBox>
  </div>
</template>
