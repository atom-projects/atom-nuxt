<script setup lang="ts">
import type { Data } from "~/utils/api";

definePageMeta({ auth: true, section: "leaderboard" });

type Board = keyof Data<"Leaderboards">;

type Entry = { user: Data<"PublicUser">; value: number };

const { t } = useLocale();

const { api } = useApi();

const { avatar } = useSession();

const { hotel } = useOfficialBrand();

const boards: Record<Board, { name: string; unit: string }> = {
  credits: { name: "Credits", unit: "Credits" },
  duckets: { name: "Duckets", unit: "Duckets" },
  diamonds: { name: "Diamonds", unit: "Diamonds" },
  mostOnline: { name: "Hours online", unit: "Hours online" },
  respectsReceived: { name: "Respect", unit: "Respect received" },
  achievementScores: { name: "Achievements", unit: "Achievement points" },
};

const { data, error } = await useAsyncData(
  "official-leaderboard",
  async () => (await api<Data<"Leaderboards">>("/leaderboards")).data,
);

const available = computed(() =>
  (Object.keys(boards) as Board[]).filter((key) => data.value?.[key]),
);

const chosen = ref<Board | null>(null);

const board = computed(() => chosen.value || available.value[0] || null);

const entries = computed<Entry[]>(() =>
  board.value ? data.value?.[board.value] || [] : [],
);

const podium = computed(() =>
  [entries.value[1], entries.value[0], entries.value[2]].flatMap((entry) =>
    entry ? [{ entry, place: entries.value.indexOf(entry) }] : [],
  ),
);

function amount(entry: Entry) {
  return (
    board.value === "mostOnline" ? Math.round(entry.value / 3600) : entry.value
  ).toLocaleString();
}

function home(entry: Entry) {
  return `/home/${encodeURIComponent(entry.user.username)}`;
}

// Podium blocks in the hotel's furniture sheet: normal size on phones, double size above.
const places = [
  {
    block:
      "h-[79px] [background-position:0_0] min-[532px]:h-[158px] min-[532px]:[background-position:0_0]",
    tag: "bg-[#ffb900]",
  },
  {
    block:
      "h-[62px] [background-position:0_-79px] min-[532px]:h-[124px] min-[532px]:[background-position:0_-158px]",
    tag: "bg-[#ccd8df]",
  },
  {
    block:
      "h-[45px] [background-position:0_-141px] min-[532px]:h-[90px] min-[532px]:[background-position:0_-282px]",
    tag: "bg-[#f1851b]",
  },
];

useSeoMeta({ title: () => t("Leaderboards") });
</script>

<template>
  <AppNotice :error="error?.message" />

  <h1 :class="officialCommunityHeading" class="mb-[0.6em] text-4xl">
    {{ t("Leaderboards") }}
  </h1>

  <div class="min-[959px]:flex min-[959px]:items-start">
    <div class="w-full min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6">
      <p class="m-0 mb-1.5 leading-[1.4]">
        {{ t("Show me the top players in:") }}
      </p>

      <div class="flex flex-wrap">
        <button
          v-for="key in available"
          :key="key"
          type="button"
          class="mr-1.5 mb-1.5 min-h-0 rounded-[6px] border-0 px-1.5 py-[3px] text-base leading-[1.4] font-normal text-white hover:bg-[#0074a6] hover:brightness-100"
          :class="key === board ? 'bg-[#0b6395]' : 'bg-[#103960]'"
          :aria-pressed="key === board"
          @click="chosen = key"
        >
          {{ t(boards[key].name) }}
        </button>
      </div>

      <section v-if="board" class="mt-6" :aria-label="t(boards[board].name)">
        <ol
          v-if="podium.length"
          class="m-0 grid list-none grid-cols-3 items-end gap-2 p-0 min-[532px]:gap-6"
        >
          <li
            v-for="{ entry, place } in podium"
            :key="entry.user.id"
            class="flex min-w-0 flex-col items-center"
          >
            <NuxtLink
              :to="home(entry)"
              class="group flex w-full flex-col items-center text-white hover:text-white"
            >
              <OfficialFigure
                class="relative z-10 -mb-[26px] h-[110px] w-16 min-[532px]:-mb-[38px] min-[532px]:h-[220px] min-[532px]:w-[128px]"
                :user="entry.user"
                wave
              />

              <span
                class="block w-[60px] bg-[url(/official/habbo/podium.png)] bg-[length:60px_215px] bg-no-repeat [image-rendering:pixelated] min-[532px]:w-[120px] min-[532px]:bg-[length:120px_430px]"
                :class="places[place]!.block"
                aria-hidden="true"
              ></span>

              <strong
                class="font-ubuntu-condensed mt-2 block w-full truncate text-center text-xl leading-[1.2] font-normal [text-shadow:0_1px_rgba(0,0,0,0.3)] group-hover:underline"
              >
                <span class="text-[#7ecaee]">#{{ place + 1 }}</span>
                {{ entry.user.username }}
              </strong>
            </NuxtLink>

            <span
              class="mt-1 block max-w-full truncate rounded-full px-3 py-0.5 text-sm leading-[1.4] font-bold text-black"
              :class="places[place]!.tag"
            >
              {{ amount(entry) }}
              <span class="max-[531px]:hidden">
                {{ t(boards[board].unit) }}
              </span>
            </span>
          </li>
        </ol>

        <ol
          v-if="entries.length > 3"
          start="4"
          class="m-0 mt-6 list-none rounded-[3px] bg-[#103960] p-0 px-3 min-[532px]:px-6"
        >
          <li
            v-for="(entry, index) in entries.slice(3)"
            :key="entry.user.id"
            class="border-b border-solid border-[#0e3955] last:border-b-0"
          >
            <NuxtLink
              :to="home(entry)"
              class="flex items-center gap-3 py-2 text-white hover:text-white"
            >
              <span
                class="font-ubuntu-condensed w-7 shrink-0 text-right text-xl leading-[1.2] text-[#7ecaee]"
              >
                {{ index + 4 }}
              </span>

              <span
                class="relative block size-[46px] shrink-0 overflow-hidden rounded-full border-2 border-solid border-[#267b91] bg-[#02353c] shadow-[0_1px_0_2px_rgba(0,0,0,0.3)]"
              >
                <img
                  class="absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 [image-rendering:pixelated]"
                  :src="avatar(entry.user, { headonly: 1 })"
                  alt=""
                />
              </span>

              <span class="min-w-0 flex-1 truncate leading-[1.4]">
                {{ entry.user.username }}
              </span>

              <span class="shrink-0 text-sm leading-[1.4] text-[#7ecaee]">
                {{ amount(entry) }} {{ t(boards[board].unit) }}
              </span>
            </NuxtLink>
          </li>
        </ol>

        <p v-if="!entries.length" class="m-0 leading-[1.4]">
          {{ t("No rankings yet.") }}
        </p>
      </section>

      <p v-else-if="!error" class="mt-6 mb-0 leading-[1.4]">
        {{ t("No rankings yet.") }}
      </p>
    </div>

    <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
      <OfficialBox :title="t('Climb the ranks')">
        {{
          t(
            "Play, trade and make friends in :hotel to climb these lists. Give respect to the players you like, finish achievements and spend time in your favourite rooms.",
            { hotel },
          )
        }}
      </OfficialBox>

      <OfficialBox :title="t('Play fair')">
        {{
          t("Scams, bots and account sharing are against the rules. Read the")
        }}
        <NuxtLink to="/help-center/rules">{{ t("hotel rules") }}</NuxtLink>.
      </OfficialBox>
    </div>
  </div>
</template>
