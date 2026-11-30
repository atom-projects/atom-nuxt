<script setup lang="ts">
definePageMeta({ layout: false, auth: true, alias: ["/me"] });

const { t } = useLocale();

const { session, error, articles } = useMePage();

const { hotel } = useOfficialBrand();

const { open, welcome } = useOfficialAppModal();

useSeoMeta({ title: () => hotel.value });

const news = computed(() => articles.value.slice(0, 7));

onMounted(() => {
  if (welcome.value) {
    welcome.value = false;

    open.value = !!session.bootstrap.clients?.air_enabled;
  }
});
</script>

<template>
  <OfficialPage>
    <AppNotice :error="error" />

    <div v-if="session.user" class="min-[959px]:flex min-[959px]:items-start">
      <div
        class="w-full min-w-0 min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6"
      >
        <OfficialMeHero />

        <div
          class="mt-6 grid items-start gap-6 min-[767px]:grid-cols-2 [&>*]:mb-0"
        >
          <OfficialMeFriends />

          <OfficialMeReferral />
        </div>

        <h2
          class="font-ubuntu-condensed m-0 mt-10 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
        >
          {{ t("Latest news") }}
        </h2>

        <OfficialNews :articles="news" />
      </div>

      <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
        <OfficialMeDiscord />

        <OfficialBox :title="t('Safety tips')">
          {{ t("Protect yourself with awareness! Learn how to") }}
          <NuxtLink to="/help-center">
            {{ t("stay safe on the internet") }}</NuxtLink>.
        </OfficialBox>

        <OfficialBox :title="t('Hotel rules')">
          {{
            t("Want to know what keeps :hotel fun and fair? Read the", {
              hotel,
            })
          }}
          <NuxtLink to="/help-center/rules">
            {{ t("hotel rules on the Help Center") }}</NuxtLink
          >
          {{ t("pages.") }}
        </OfficialBox>
      </div>
    </div>
  </OfficialPage>
</template>
