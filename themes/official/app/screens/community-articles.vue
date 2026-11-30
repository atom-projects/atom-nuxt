<script setup lang="ts">
import type { Data } from "~/utils/api";

definePageMeta({ layout: "default" });

const { t } = useLocale();

const { api } = useApi();

const { busy, error, run } = usePage();

const { data: listing, error: initialError } = await useAsyncData(
  "official-articles",
  () => api<Data<"Article">[]>("/articles"),
);

if (initialError.value) {
  throw createError({
    statusCode:
      (initialError.value as { status?: number }).status ||
      initialError.value.statusCode ||
      500,
    statusMessage: initialError.value.message,
  });
}

const articles = computed(() => listing.value?.data || []);

const page = computed(() => listing.value?.meta?.current_page || 1);

const last = computed(() => listing.value?.meta?.last_page || 1);

function go(target: number) {
  run(async () => {
    listing.value = await api<Data<"Article">[]>(`/articles?page=${target}`);

    window.scrollTo({ top: 0 });
  });
}

useSeoMeta({
  title: () => t("News"),
  description: () => t("Our most recent articles"),
  ogTitle: () => t("News"),
  ogDescription: () => t("Our most recent articles"),
  ogType: "website",
});
</script>

<template>
  <AppNotice :error="error" />

  <h1 class="sr-only">{{ t("News") }}</h1>

  <div class="min-[959px]:flex min-[959px]:items-start">
    <section
      class="w-full min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6"
      :aria-busy="busy"
    >
      <OfficialCommunityArticleItem
        v-for="article in articles"
        :key="article.id"
        :article="article"
      />

      <p v-if="!articles.length" class="m-0 leading-[1.4]">
        {{ t("There are no articles yet.") }}
      </p>

      <OfficialCommunityPager :page="page" :last="last" :busy="busy" @go="go" />
    </section>

    <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
      <OfficialBox :title="t('Safety tips')">
        {{ t("Protect yourself with awareness! Learn how to") }}
        <NuxtLink to="/help-center">
          {{ t("stay safe on the internet") }}</NuxtLink>.
      </OfficialBox>
    </div>
  </div>
</template>
