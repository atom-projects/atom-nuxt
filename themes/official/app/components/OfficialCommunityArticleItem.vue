<script setup lang="ts">
import type { Data } from "~/utils/api";

const props = defineProps<{ article: Data<"Article"> }>();

const { locale } = useLocale();

const { safeUrl } = useApi();

const link = computed(() => `/community/article/${props.article.slug}`);
</script>

<template>
  <article
    class="relative my-6 min-h-[100px] pl-[112px] first:mt-0 min-[959px]:min-h-[120px] min-[959px]:pl-[132px]"
  >
    <NuxtLink
      :to="link"
      class="absolute top-0 left-0 block size-[100px] overflow-hidden bg-[#0b6395] shadow-[3px_3px_rgba(0,0,0,0.3)] min-[959px]:size-[120px]"
      tabindex="-1"
      aria-hidden="true"
    >
      <img
        v-if="safeUrl(article.image)"
        :src="safeUrl(article.image)"
        alt=""
        class="size-full max-w-none object-cover"
      />
    </NuxtLink>

    <NuxtLink :to="link" class="block">
      <h2 :class="officialCommunityHeading" class="text-2xl">
        {{ article.title }}
      </h2>
    </NuxtLink>

    <p class="m-0 text-sm leading-[1.4] text-[#999] italic">
      <time :datetime="article.created_at || undefined">
        {{ officialCommunityDate(article.created_at, locale) }}
      </time>
      <template v-if="article.author">
        <span v-if="article.created_at" class="not-italic"> | </span>
        <NuxtLink
          :to="`/home/${encodeURIComponent(article.author.username)}`"
          class="text-white"
        >
          {{ article.author.username }}
        </NuxtLink>
      </template>
    </p>

    <p class="m-0 mt-[0.75em] text-sm leading-[1.4]">
      {{ article.short_story }}
    </p>
  </article>
</template>
