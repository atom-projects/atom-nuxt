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
  <div
    class="font-ubuntu flex min-h-screen min-w-[320px] [font-synthesis:weight_style] flex-col bg-[#0c3a65] text-base leading-[1.4] text-[#7ecaee] [&_a:hover]:text-white"
  >
    <div
      class="w-full flex-[1_0_auto] overflow-hidden bg-[linear-gradient(135deg,#15507c,#0c3a65)] bg-fixed bg-no-repeat"
    >
      <OfficialHeader />

      <main class="mx-auto my-6 max-w-[1200px] px-3">
        <h1
          class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
        >
          {{ t("Latest news") }}
        </h1>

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
      </main>
    </div>

    <OfficialFooter />
  </div>
</template>
