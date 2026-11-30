<script setup lang="ts">
import type { Data } from "~/utils/api";

definePageMeta({ layout: false, authKind: "login" });

const { t } = useLocale();

const { api } = useApi();

const { session } = useSession();

const hotel = computed(() => session.bootstrap.hotel_name || "Atom Hotel");

useSeoMeta({ title: () => hotel.value });

const { data: articles } = await useAsyncData(
  "official-landing-news",
  async () => {
    try {
      return (await api<Data<"Article">[]>("/articles")).data.slice(0, 7);
    } catch {
      return [];
    }
  },
);
</script>

<template>
  <OfficialPage :title="t('Latest news')">
    <template #header>
      <OfficialHeader />
    </template>

    <div class="min-[959px]:flex min-[959px]:items-start">
      <OfficialNews
        :articles="articles || []"
        class="w-full min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6"
      />

      <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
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
