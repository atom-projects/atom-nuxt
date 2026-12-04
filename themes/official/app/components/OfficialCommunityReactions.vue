<script setup lang="ts">
import type { Data, Envelope } from "~/utils/api";

type ArticleResponse = Envelope<Data<"Article">> & {
  reactions?: Record<string, number>;
  my_reactions?: string[];
  reaction_users?: Record<string, string[]>;
};

const props = defineProps<{
  slug: string;
  initialReactions: Record<string, number>;
  initialMyReactions: string[];
  initialReactionUsers?: Record<string, string[]>;
}>();

const { t } = useLocale();

const { api } = useApi();

const { session } = useSession();

const { busy, error, run } = usePage();

const reactions = ref(props.initialReactions);

const myReactions = ref(props.initialMyReactions);

const reactionUsers = ref(props.initialReactionUsers || {});

const dialog = ref<HTMLDialogElement>();

const shown = ref("");

const tooltipId = useId();

const counted = computed(() =>
  Object.entries(reactions.value).filter(([, count]) => count > 0),
);

const available = computed(() =>
  (session.bootstrap.reactions || []).filter(
    (reaction) =>
      !reactions.value[reaction] && !myReactions.value.includes(reaction),
  ),
);

function icon(name: string) {
  return `/assets/images/icons/reactions/${name}.png`;
}

async function react(reaction: string) {
  if (!session.user || busy.value) {
    return;
  }

  await run(async () => {
    await api(
      `/articles/${props.slug}/reactions/${encodeURIComponent(reaction)}`,
      myReactions.value.includes(reaction) ? "DELETE" : "PUT",
    );

    const result = (await api<Data<"Article">>(
      `/articles/${props.slug}`,
    )) as ArticleResponse;

    reactions.value = result.reactions || {};

    myReactions.value = result.my_reactions || [];

    reactionUsers.value = result.reaction_users || {};
  });

  dialog.value?.close();
}

const chip =
  "flex h-9 min-h-0 items-center gap-1.5 rounded-[6px] border-2 border-solid px-2 py-0 text-sm leading-[1.4] font-normal text-white shadow-[0_2px_0_0_rgba(0,0,0,0.3)] hover:brightness-100";
</script>

<template>
  <AppNotice :error="error" />

  <div
    class="flex flex-wrap items-center gap-1.5"
    :aria-label="t('Reactions')"
    role="group"
  >
    <button
      v-if="session.user"
      type="button"
      :class="chip"
      class="border-[#ffea00] bg-[#ffb900] px-3 text-[#593b00] uppercase hover:border-[#fff57a] hover:bg-[#ffd200] active:translate-y-0.5 active:shadow-none"
      @click="dialog?.showModal()"
    >
      {{ t("Add") }}
    </button>

    <span
      v-for="[reaction, count] in counted"
      :key="reaction"
      class="relative"
      @mouseenter="shown = reaction"
      @mouseleave="shown = ''"
      @focusin="shown = reaction"
      @focusout="shown = ''"
      @keydown.esc="shown = ''"
    >
      <button
        type="button"
        :class="[
          chip,
          myReactions.includes(reaction)
            ? 'border-[#2a9cde] bg-[#0b6395]'
            : 'border-[#0e3955] bg-[#103960] hover:bg-[#0074a6]',
          { 'cursor-default hover:bg-[#103960]': !session.user },
        ]"
        :aria-pressed="myReactions.includes(reaction)"
        :aria-disabled="busy || !session.user"
        :aria-describedby="
          shown === reaction && reactionUsers[reaction]?.length
            ? tooltipId
            : undefined
        "
        @click="!busy && session.user && react(reaction)"
      >
        <img :src="icon(reaction)" :alt="reaction" />
        <span>{{ count }}</span>
      </button>

      <span
        v-if="shown === reaction && reactionUsers[reaction]?.length"
        :id="tooltipId"
        role="tooltip"
        class="absolute bottom-full left-0 z-50 mb-2 block w-48 rounded-[6px] border-2 border-solid border-[#2685bc] bg-[#006392] px-3 py-2 text-center text-sm leading-[1.4] text-white shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
      >
        <span
          class="mb-1 flex items-center justify-center gap-1 text-[#7ecaee]"
        >
          {{ t("Reactions with") }}
          <img :src="icon(reaction)" :alt="reaction" />
        </span>
        <span
          v-for="username in reactionUsers[reaction]"
          :key="username"
          class="block truncate"
        >
          {{ username }}
        </span>
      </span>
    </span>
  </div>

  <dialog
    v-if="session.user"
    ref="dialog"
    class="font-ubuntu m-auto w-[calc(100%-24px)] max-w-[500px] overflow-visible rounded-[10px] border-[3px] border-solid border-[#2685bc] bg-[#006392] p-0 pb-1.5 text-base leading-[1.4] text-[#7ecaee] shadow-[0_1px_2px_rgba(0,0,0,0.3)] backdrop:bg-[#0c3a65]/90"
    aria-labelledby="reaction-dialog-title"
    @click="$event.target === dialog && dialog?.close()"
  >
    <h2
      id="reaction-dialog-title"
      class="font-ubuntu-condensed m-0 rounded-[8px] bg-[#0e3955] px-10 text-center text-2xl leading-[42px] font-normal text-white normal-case [text-shadow:0_1px_#000]"
    >
      {{ t("Insert Reaction") }}
    </h2>

    <button
      type="button"
      class="official-sprite absolute top-[11px] right-3 block size-5 min-h-0 rounded-none border-0 bg-transparent p-0 hover:brightness-100 [--sprite-2x:-152px_-508px] [--sprite:-762px_-588px]"
      :aria-label="t('Close')"
      @click="dialog?.close()"
    ></button>

    <p v-if="error" role="alert" class="m-0 px-6 pt-3 text-white">
      {{ t(error) }}
    </p>

    <div class="flex flex-wrap justify-center gap-3 px-6 py-6">
      <button
        v-for="reaction in available"
        :key="reaction"
        type="button"
        class="flex size-12 min-h-0 items-center justify-center rounded-[6px] border-2 border-solid border-[#2685bc] bg-[#0b6395] p-0 shadow-[0_2px_0_0_rgba(0,0,0,0.3)] hover:bg-[#2a9cde] hover:brightness-100 active:translate-y-0.5 active:shadow-none"
        :disabled="busy"
        @click="react(reaction)"
      >
        <img :src="icon(reaction)" :alt="reaction" />
      </button>

      <p v-if="!available.length" class="m-0 text-center">
        {{ t("You have used every reaction on this article.") }}
      </p>
    </div>
  </dialog>
</template>
