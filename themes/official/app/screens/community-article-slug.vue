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

const { avatar } = useSession();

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
        class="relative h-[140px] max-w-[759px] overflow-hidden bg-[#0e3955] text-white shadow-[3px_3px_rgba(0,0,0,0.3)] min-[767px]:h-[190px]"
      >
        <img
          v-if="image"
          :src="image"
          alt=""
          class="absolute inset-0 size-full max-w-none object-cover object-right"
        />
        <span
          class="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,57,85,0.95),rgba(14,57,85,0.7)_45%,transparent_75%)]"
          aria-hidden="true"
        ></span>

        <div
          class="absolute inset-x-0 bottom-0 max-w-[460px] p-3 min-[767px]:px-4 min-[767px]:pb-4"
        >
          <h1
            :class="officialCommunityHeading"
            class="line-clamp-2 text-3xl leading-[1.05] break-words min-[767px]:text-4xl"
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
      </header>

      <p
        v-if="article.short_story"
        class="m-0 mt-5 max-w-[759px] text-lg leading-[1.4] text-white min-[767px]:px-6"
      >
        {{ article.short_story }}
      </p>

      <article class="mt-4 max-w-[759px] min-[767px]:px-6">
        <RichText
          class="rounded-[3px] bg-[#0e3955]/75 px-5 py-5 text-[17px] leading-[1.7]! text-[#e8f3fa] min-[767px]:px-8 min-[767px]:py-7 [&_:is(h2,h3,h4)]:font-ubuntu-condensed [&_:is(h2,h3,h4)]:mt-7! [&_:is(h2,h3,h4)]:mb-2! [&_:is(h2,h3,h4)]:leading-[1.2] [&_:is(h2,h3,h4)]:font-normal [&_:is(h2,h3,h4)]:text-white [&_:is(h2,h3,h4)]:uppercase [&_:is(p,ul,ol)]:mb-4! [&_:is(p,ul,ol)]:max-w-[68ch] [&>*:first-child]:mt-0! [&>*:last-child]:mb-0! [&_a]:text-[#7ecaee]! [&_a]:underline! [&_a]:decoration-[#7ecaee]/50! [&_a]:underline-offset-2 [&_a:hover]:text-white! [&_h2]:text-[26px] [&_h3]:text-[22px] [&_h4]:text-lg [&_li]:mb-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_p:empty]:hidden [&_p:has(>br:only-child)]:hidden [&_strong]:font-bold [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-6 [&_li::marker]:text-[#7ecaee]"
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
    </div>

    <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
      <OfficialBox v-if="article.author" :title="t('Written by')">
        <NuxtLink
          :to="`/home/${encodeURIComponent(article.author.username)}`"
          class="group flex items-center gap-3 text-white hover:text-white"
        >
          <span class="relative block size-[54px] shrink-0">
            <span
              class="absolute inset-0 overflow-hidden rounded-full border-2 border-solid border-[#267b91] bg-[#02353c] group-hover:border-[#53bdf9]"
            >
              <img
                class="absolute -top-0.5 left-1/2 max-w-none -translate-x-1/2 [image-rendering:pixelated]"
                :src="
                  avatar(article.author, {
                    headonly: 1,
                    size: 'm',
                    direction: 2,
                    head_direction: 2,
                  })
                "
                :alt="article.author.username"
              />
            </span>
            <span
              class="absolute right-0 bottom-0 block size-3 rounded-full border-2 border-solid border-[#0b6395]"
              :class="article.author.online ? 'bg-[#8eda55]' : 'bg-[#8a9aa6]'"
              :aria-label="t(article.author.online ? 'Online' : 'Offline')"
              role="img"
            ></span>
          </span>

          <span class="min-w-0">
            <strong
              class="font-ubuntu-condensed block truncate text-xl leading-[1.2] font-normal group-hover:underline"
            >
              {{ article.author.username }}
            </strong>
            <span
              v-if="detail.author_display?.rank_name"
              class="block truncate text-sm leading-[1.4] text-white"
            >
              {{ detail.author_display.rank_name }}
            </span>
            <span class="block truncate text-sm leading-[1.4] text-[#7ecaee]">
              {{ article.author.motto || t("No motto") }}
            </span>
          </span>
        </NuxtLink>
      </OfficialBox>

      <OfficialBox :title="t('Latest news')">
        <ul v-if="others.length" class="m-0 list-none p-0">
          <li
            v-for="other in others"
            :key="other.id"
            class="border-b border-solid border-[#0e3955] py-2 first:pt-0 last:border-b-0 last:pb-0"
          >
            <NuxtLink
              :to="`/community/article/${other.slug}`"
              class="block text-white hover:text-white hover:underline"
            >
              {{ other.title }}
            </NuxtLink>
            <span v-if="other.created_at" class="text-sm text-[#9fc6dc]">
              {{ officialCommunityDate(other.created_at, locale) }}
            </span>
          </li>
        </ul>

        <p v-else class="m-0 leading-[1.4]">
          {{ t("There are no other articles yet.") }}
        </p>
      </OfficialBox>

      <OfficialBox :title="t('Safety tips')">
        {{ t("Protect yourself with awareness! Learn how to") }}
        <NuxtLink to="/help-center">
          {{ t("stay safe on the internet") }}</NuxtLink>.
      </OfficialBox>
    </div>
  </div>
</template>
