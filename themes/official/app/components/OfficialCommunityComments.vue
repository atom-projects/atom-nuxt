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
      class="mb-3 block rounded-[3px] bg-[#103960] p-3 min-[532px]:p-6"
      @submit.prevent="postComment"
    >
      <textarea
        v-model="comment"
        required
        maxlength="255"
        :class="officialInput"
        class="max-h-[160px] min-h-[96px] resize-y"
        :aria-label="t('Your comment')"
        :placeholder="t('Write a comment...')"
        @keydown.ctrl.enter.prevent="postComment"
      ></textarea>

      <div
        class="mt-1.5 flex items-center justify-between gap-3 text-sm leading-[1.4]"
      >
        <span>{{ t("Tip: Press Ctrl + Enter to post quickly") }}</span>
        <span class="shrink-0">{{ comment.length }}/255</span>
      </div>

      <button
        :class="officialButton"
        class="mt-3 min-[532px]:ml-auto min-[532px]:w-fit"
        :disabled="busy"
      >
        {{ t("Post comment") }}
      </button>
    </form>

    <ul class="m-0 list-none p-0">
      <li
        v-for="item in comments"
        :key="item.id"
        class="flex items-start gap-3 border-b border-solid border-[#0e3955] py-3 last:border-b-0"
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

        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-3">
            <p class="m-0 min-w-0 truncate leading-[1.4]">
              <NuxtLink :to="home(item.author?.username)" class="text-white">
                {{ item.author?.username }}
              </NuxtLink>
              <span class="ml-1.5 text-sm text-[#999] italic">
                {{ relativeDate(item.created_at, locale) }}
              </span>
            </p>

            <button
              v-if="item.can_delete"
              type="button"
              class="min-h-0 shrink-0 rounded-[5px] border-2 border-solid border-[#f37387] bg-[#c0174e] px-2 py-0.5 text-xs leading-[1.2] font-normal text-white uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] hover:border-[#ff9598] hover:bg-[#f9586d] hover:brightness-100 active:translate-y-0.5 active:bg-[#820022] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:opacity-40"
              :aria-label="t('Delete comment')"
              :disabled="busy"
              @click="removeComment(item.id)"
            >
              {{ t("Delete") }}
            </button>
          </div>

          <p
            class="m-0 mt-1 leading-[1.4] break-words whitespace-pre-wrap text-white"
          >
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
