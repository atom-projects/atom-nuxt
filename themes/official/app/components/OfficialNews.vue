<script setup lang="ts">
import type { Data } from "~/utils/api";

defineProps<{ articles: Data<"Article">[] }>();

const { t, locale } = useLocale();

const { safeUrl } = useApi();

const shadow = "shadow-[3px_3px_rgba(0,0,0,0.3)]";

const title =
  "m-0 font-ubuntu-condensed font-normal leading-[1.2] text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]";

function date(value: string | null) {
  return value
    ? new Date(value).toLocaleDateString(locale.value, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";
}

function link(article: Data<"Article">) {
  return `/community/article/${article.slug}`;
}
</script>

<template>
  <section>
    <template v-for="(article, index) in articles" :key="article.id">
      <article
        v-if="index === 0"
        class="relative mb-6 text-white min-[767px]:h-[300px]"
      >
        <NuxtLink
          :to="link(article)"
          class="mb-3 block min-[767px]:absolute min-[767px]:m-0 min-[767px]:h-[300px] min-[767px]:w-full min-[767px]:max-w-[759px] min-[767px]:overflow-hidden"
          :class="shadow"
        >
          <figure
            class="relative m-0 h-[200px] w-full overflow-hidden min-[767px]:absolute min-[767px]:h-[300px]"
          >
            <img
              v-if="safeUrl(article.image)"
              :src="safeUrl(article.image)"
              :alt="article.title"
              class="absolute top-[-50px] right-0 min-[767px]:static min-[767px]:h-full min-[767px]:w-full min-[767px]:object-cover min-[767px]:object-right"
            />
          </figure>
        </NuxtLink>

        <NuxtLink
          :to="link(article)"
          class="block min-[767px]:relative min-[767px]:m-0 min-[767px]:max-w-[330px] min-[767px]:px-3 min-[767px]:pt-3"
        >
          <h2 :class="title" class="text-4xl min-[767px]:leading-none">
            {{ article.title }}
          </h2>
        </NuxtLink>

        <aside
          class="pointer-events-none text-sm leading-[1.4] text-[#999] italic min-[767px]:relative min-[767px]:max-w-[330px] min-[767px]:px-3 min-[767px]:pt-3"
        >
          <time :datetime="article.created_at || undefined">
            {{ date(article.created_at) }}
          </time>
          <template v-if="article.author">
            <span class="not-italic"> | </span>
            <span class="text-white">{{ article.author.username }}</span>
          </template>
        </aside>

        <p
          class="pointer-events-none m-0 mt-[0.75em] text-sm leading-[1.4] min-[767px]:relative min-[767px]:mt-0 min-[767px]:max-w-[330px] min-[767px]:px-3 min-[767px]:pt-3"
        >
          {{ article.short_story }}
        </p>
      </article>
    </template>

    <div
      class="grid grid-cols-1 gap-6 min-[767px]:grid-cols-2 min-[959px]:grid-cols-1 min-[1199px]:grid-cols-2"
    >
      <article
        v-for="article in articles.slice(1)"
        :key="article.id"
        class="relative min-h-[100px] pl-[112px] min-[959px]:min-h-[120px] min-[959px]:pl-[132px]"
      >
        <NuxtLink :to="link(article)" class="block">
          <figure
            class="absolute top-0 left-0 m-0 size-[100px] overflow-hidden min-[959px]:size-[120px]"
            :class="shadow"
          >
            <img
              v-if="safeUrl(article.image)"
              :src="safeUrl(article.image)"
              :alt="article.title"
              class="absolute inset-0 size-full max-w-none object-cover"
            />
          </figure>
        </NuxtLink>

        <NuxtLink :to="link(article)" class="block">
          <h2 :class="title" class="text-2xl">{{ article.title }}</h2>
        </NuxtLink>

        <aside class="text-sm leading-[1.4] text-[#999] italic">
          <time :datetime="article.created_at || undefined">
            {{ date(article.created_at) }}
          </time>
          <template v-if="article.author">
            <span class="not-italic"> | </span>
            <span class="text-white">{{ article.author.username }}</span>
          </template>
        </aside>

        <p class="m-0 mt-[0.75em] text-sm leading-[1.4]">
          {{ article.short_story }}
        </p>
      </article>
    </div>

    <div class="mt-6 flow-root">
      <NuxtLink
        to="/community/articles"
        class="font-ubuntu-condensed relative float-right m-0 inline-block pr-[29px] text-right text-xl leading-7 text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)] hover:text-white"
      >
        {{ t("More news") }}
        <span
          class="official-sprite absolute top-1/2 right-0 -mt-[11px] block h-[22px] w-[23px] [--sprite-2x:-254px_-461px] [--sprite:-527px_-359px]"
          aria-hidden="true"
        ></span>
      </NuxtLink>
    </div>
  </section>
</template>
