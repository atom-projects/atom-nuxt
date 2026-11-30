<script setup lang="ts">
import type { Data, Envelope } from "~/utils/api";
import { relativeDate } from "~/utils/date";

const props = defineProps<{
  slug: string;
  canComment: boolean;
  canPostComment?: boolean;
  initial: Envelope<Data<"Comment">[]> | null;
}>();

const { t, locale } = useLocale();

const { api } = useApi();

const { session, avatar } = useSession();

const { busy, error, fields, success, run } = usePage();

const result = ref(props.initial);

const comment = ref("");

const canPost = ref(props.canPostComment !== false);

const comments = computed(() => result.value?.data || []);

const page = computed(() => result.value?.meta?.current_page || 1);

const last = computed(() => result.value?.meta?.last_page || 1);

const showForm = computed(
  () => !!session.user && props.canComment && canPost.value,
);

async function loadComments(target = 1) {
  const [replies, detail] = await Promise.all([
    api<Data<"Comment">[]>(`/articles/${props.slug}/comments?page=${target}`),
    api<Data<"Article">>(`/articles/${props.slug}`) as Promise<
      Envelope<Data<"Article">> & { can_post_comment?: boolean }
    >,
  ]);

  result.value = replies;

  canPost.value = detail.can_post_comment !== false;
}

async function postComment() {
  if (busy.value || !comment.value.trim()) {
    return;
  }

  await run(async () => {
    await api(`/articles/${props.slug}/comments`, "POST", {
      comment: comment.value,
    });

    comment.value = "";

    await loadComments();
  }, "Your comment has been posted.");
}

async function removeComment(id: number) {
  await run(async () => {
    await api(`/comments/${id}`, "DELETE");

    await loadComments();
  }, "Comment deleted.");
}

function home(username?: string) {
  return `/home/${encodeURIComponent(username || "")}`;
}
</script>

<template>
  <AppNotice :error="error" :fields="fields" :success="success" />

  <section v-if="canComment && (comments.length || showForm)" class="mt-6">
    <h2 :class="officialCommunityHeading" class="mb-3 text-2xl">
      {{ t("Comments") }}
    </h2>

    <form
      v-if="showForm"
      class="mb-6 flex items-start gap-4"
      @submit.prevent="postComment"
    >
      <span
        class="relative block size-[50px] shrink-0 overflow-hidden rounded-full border-2 border-solid border-[#267b91] bg-[#02353c] shadow-[0_1px_0_2px_rgba(0,0,0,0.3)]"
      >
        <img
          class="absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 [image-rendering:pixelated]"
          :src="avatar(session.user, { headonly: 1 })"
          alt=""
        />
      </span>

      <div class="min-w-0 flex-1">
        <div
          class="relative min-w-0 flex-1 border border-solid border-[#2685bc] bg-[#0b6395] px-3 py-2 text-white shadow-[0_2px_0_rgba(0,0,0,0.3)] before:absolute before:top-[18px] before:-left-[9px] before:border-y-[7px] before:border-r-[9px] before:border-l-0 before:border-solid before:border-y-transparent before:border-r-[#2685bc] before:content-[''] after:absolute after:top-[19px] after:-left-[7px] after:border-y-[6px] after:border-r-[8px] after:border-l-0 after:border-solid after:border-y-transparent after:border-r-[#0b6395] after:content-[''] p-0!"
        >
          <textarea
            v-model="comment"
            required
            maxlength="255"
            class="relative z-10 m-0 block max-h-[160px] min-h-[84px] w-full resize-y rounded-none border-0 bg-transparent px-3 py-2 text-base leading-[1.4] font-normal text-white placeholder:text-[#9fc6dc] focus:ring-0 focus:outline-none"
            :aria-label="t('Your comment')"
            :placeholder="t('Write a comment...')"
            @keydown.ctrl.enter.prevent="postComment"
          ></textarea>
        </div>

        <div class="mt-2 flex flex-wrap items-center justify-between gap-3">
          <span class="flex gap-4 text-sm leading-[1.4]">
            <span>{{ comment.length }}/255</span>
            <span>{{ t("Ctrl + Enter posts") }}</span>
          </span>

          <button
            :class="officialButton"
            class="w-fit! px-4! py-2! text-sm!"
            :disabled="busy"
          >
            {{ t("Post comment") }}
          </button>
        </div>
      </div>
    </form>

    <ul class="m-0 flex list-none flex-col gap-4 p-0">
      <li
        v-for="item in comments"
        :key="item.id"
        class="flex items-start gap-4"
      >
        <NuxtLink
          :to="home(item.author?.username)"
          class="relative block size-[50px] shrink-0 overflow-hidden rounded-full border-2 border-solid border-[#267b91] bg-[#02353c] shadow-[0_1px_0_2px_rgba(0,0,0,0.3)]"
        >
          <img
            class="absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 [image-rendering:pixelated]"
            :src="avatar(item.author, { headonly: 1 })"
            :alt="item.author?.username"
          />
        </NuxtLink>

        <div
          class="relative min-w-0 flex-1 border border-solid border-[#2685bc] bg-[#0b6395] px-3 py-2 text-white shadow-[0_2px_0_rgba(0,0,0,0.3)] before:absolute before:top-[18px] before:-left-[9px] before:border-y-[7px] before:border-r-[9px] before:border-l-0 before:border-solid before:border-y-transparent before:border-r-[#2685bc] before:content-[''] after:absolute after:top-[19px] after:-left-[7px] after:border-y-[6px] after:border-r-[8px] after:border-l-0 after:border-solid after:border-y-transparent after:border-r-[#0b6395] after:content-['']"
        >
          <div class="flex items-baseline justify-between gap-3">
            <p class="m-0 min-w-0 truncate text-sm leading-[1.4]">
              <NuxtLink
                :to="home(item.author?.username)"
                class="font-bold text-white hover:text-white hover:underline"
              >
                {{ item.author?.username }}
              </NuxtLink>
              <span class="ml-1.5 text-[#9fc6dc]">
                {{ relativeDate(item.created_at, locale) }}
              </span>
            </p>

            <button
              v-if="item.can_delete"
              type="button"
              class="m-0 min-h-0 shrink-0 rounded-none border-0 bg-transparent p-0 text-xs leading-[1.4] font-normal text-[#9fc6dc] hover:text-[#ff9598] hover:underline hover:brightness-100 disabled:opacity-40"
              :aria-label="t('Delete comment')"
              :disabled="busy"
              @click="removeComment(item.id)"
            >
              {{ t("Delete") }}
            </button>
          </div>

          <p class="m-0 mt-0.5 leading-[1.4] break-words whitespace-pre-wrap">
            {{ item.comment }}
          </p>
        </div>
      </li>
    </ul>

    <OfficialCommunityPager
      :page="page"
      :last="last"
      :busy="busy"
      @go="run(() => loadComments($event))"
    />
  </section>
</template>
