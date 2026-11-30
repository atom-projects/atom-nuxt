<script setup lang="ts">
import type { Data, Envelope } from "~/utils/api";

definePageMeta({ layout: "default" });

type ArticleResponse = Envelope<Data<"Article">> & {
  reactions?: Record<string, number>;
  my_reactions?: string[];
  reaction_users?: Record<string, string[]>;
  author_display?: { rank_name: string; background_url: string };
  can_post_comment?: boolean;
};

const { t, locale } = useLocale();

const { api, mediaUrl, safeUrl } = useApi();

const route = useRoute();

const slug = encodeURIComponent(String(route.params.slug || ""));

const { data, error } = await useAsyncData(
  `official-article:${slug}`,
  async () => {
    try {
      const [detail, comments, recent] = await Promise.all([
        api<Data<"Article">>(`/articles/${slug}`) as Promise<ArticleResponse>,
        api<Data<"Comment">[]>(`/articles/${slug}/comments`),
        api<Data<"Article">[]>("/articles"),
      ]);

      return {
        detail,
        comments,
        others: recent.data
          .filter((item) => item.id !== detail.data.id)
          .slice(0, 5),
      };
    } catch (failure) {
      const cause = failure as { status?: number; message?: string };

      throw createError({
        statusCode: cause.status || 500,
        statusMessage: cause.message || "Could not load this page.",
      });
    }
  },
);

if (error.value || !data.value) {
  throw createError({
    statusCode:
      (error.value as { status?: number } | null)?.status ||
      error.value?.statusCode ||
      500,
    statusMessage: error.value?.message,
  });
}

const { detail, comments, others } = data.value;

const article = detail.data;

const image = safeUrl(article.image);

const info = "m-0 text-sm leading-[1.4] text-[#999] italic";

const box =
  "mt-6 overflow-hidden rounded-[3px] bg-[#0b6395] px-3 py-6 min-[532px]:px-6 min-[959px]:mt-0 min-[959px]:w-[calc(50%-12px)]";

const boxTitle =
  "font-ubuntu-condensed m-0 -mx-3 -mt-6 mb-3 bg-[#0e3955] px-3 py-1.5 text-xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_#000] min-[532px]:-mx-6 min-[532px]:px-6";

useSeoMeta({
  title: () => article.title,
  description: () => article.short_story || t("Our most recent articles"),
  ogTitle: () => article.title,
  ogDescription: () => article.short_story || t("Our most recent articles"),
  ogImage: () => (article.image ? mediaUrl(article.image) : undefined),
  ogType: "article",
});
</script>

<template>
  <div class="min-[959px]:flex min-[959px]:items-start">
    <div class="w-full min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6">
      <header
        class="relative mb-3 text-white min-[767px]:h-[300px] min-[767px]:max-w-[759px]"
      >
        <figure
          class="relative m-0 mb-3 h-[200px] w-full overflow-hidden bg-[#0e3955] shadow-[3px_3px_rgba(0,0,0,0.3)] min-[767px]:absolute min-[767px]:inset-0 min-[767px]:m-0 min-[767px]:h-[300px]"
        >
          <img
            v-if="image"
            :src="image"
            alt=""
            class="absolute inset-0 size-full max-w-none object-cover object-right"
          />
          <span
            v-if="image"
            class="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(14,57,85,0.95),rgba(14,57,85,0.75)_40%,transparent_65%)] min-[767px]:block"
            aria-hidden="true"
          ></span>
        </figure>

        <div
          class="min-[767px]:relative min-[767px]:max-w-[330px] min-[767px]:p-3 min-[767px]:pb-0"
        >
          <h1
            :class="officialCommunityHeading"
            class="text-4xl break-words min-[767px]:leading-none"
          >
            {{ article.title }}
          </h1>

          <p :class="info">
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
        </div>

        <p
          v-if="article.short_story"
          class="mx-0 my-[0.75em] leading-[1.4] font-bold text-[#7ecaee] min-[767px]:relative min-[767px]:m-0 min-[767px]:max-w-[330px] min-[767px]:px-3 min-[767px]:pt-3 min-[767px]:text-sm min-[767px]:font-normal min-[767px]:text-white"
        >
          {{ article.short_story }}
        </p>
      </header>

      <article class="max-w-[759px] min-[767px]:px-6">
        <RichText
          class="leading-[1.4]! [&_:is(h2,h3)]:font-ubuntu-condensed [&_:is(h2,h3)]:font-normal [&_:is(h2,h3)]:text-white [&_:is(h2,h3)]:uppercase [&_:is(p,ul,ol,h2,h3)]:mb-3! [&_a]:text-white! [&_a]:no-underline! [&_a:hover]:underline! [&_h2]:text-2xl [&_h3]:text-xl [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-[26px] [&_strong]:text-white [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-[26px]"
          :html="article.full_story"
        />

        <div class="mt-6">
          <OfficialCommunityReactions
            :slug="slug"
            :initial-reactions="detail.reactions || {}"
            :initial-my-reactions="detail.my_reactions || []"
            :initial-reaction-users="detail.reaction_users || {}"
          />
        </div>

        <OfficialCommunityComments
          :slug="slug"
          :can-comment="!!article.can_comment"
          :can-post-comment="detail.can_post_comment"
          :initial="comments"
        />
      </article>

      <footer
        class="max-w-[759px] min-[959px]:mt-6 min-[959px]:flex min-[959px]:items-start min-[959px]:gap-6"
      >
        <section v-if="article.author" :class="box">
          <h2 :class="boxTitle">{{ t("Written by") }}</h2>

          <OfficialCommunityMember
            :user="article.author"
            :role="detail.author_display?.rank_name"
            :background="detail.author_display?.background_url"
          />
        </section>

        <section :class="box">
          <h2 :class="boxTitle">{{ t("Latest news") }}</h2>

          <p
            v-for="other in others"
            :key="other.id"
            class="m-0 mt-1.5 leading-[1.4] first-of-type:mt-0"
          >
            <NuxtLink
              :to="`/community/article/${other.slug}`"
              class="text-white"
            >
              {{ other.title }}
            </NuxtLink>
            <span v-if="other.created_at" class="text-[#999]">
              ({{ officialCommunityDate(other.created_at, locale) }})
            </span>
          </p>

          <p v-if="!others.length" class="m-0 leading-[1.4]">
            {{ t("There are no other articles yet.") }}
          </p>
        </section>
      </footer>
    </div>

    <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
      <OfficialBox :title="t('Safety tips')">
        {{ t("Protect yourself with awareness! Learn how to") }}
        <NuxtLink to="/help-center">
          {{ t("stay safe on the internet") }}</NuxtLink>.
      </OfficialBox>
    </div>
  </div>
</template>
