<script setup lang="ts">
definePageMeta({ auth: true });

const { t } = useLocale();

useHead({
  link: [
    {
      rel: "stylesheet",
      href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.0/css/all.min.css",
      integrity:
        "sha512-DxV+EoADOkOygM4IR9yXP8Sb2qwgidEmeqAEmDKIOfPRQZOWbXCzLC6vjbZyy0vPisbH2SyW27+ddLVCN+OMzQ==",
      crossorigin: "anonymous",
      referrerpolicy: "no-referrer",
    },
  ],
});

useSeoMeta({ title: () => t("Badge drawer") });

const { api, safeUrl } = useApi();

const { session, avatar } = useSession();

type BadgeConfig = { cost?: number; currency?: string; badge_url?: string };

const { busy, error, fields, success, run } = usePage();

const { data: initial, error: initialError } = await useAsyncData(
  "badge-config",
  async () => (await api<BadgeConfig>("/badges")).data,
);

const config = ref<BadgeConfig>(initial.value || {});

const canvas = useTemplateRef<HTMLCanvasElement>("canvas");

const preview = useTemplateRef<HTMLCanvasElement>("preview");

const fileInput = useTemplateRef<HTMLInputElement>("fileInput");

const {
  color,
  eraser,
  copyMode,
  showGrid,
  hasPixels,
  recentColors,
  error: canvasError,
  selectColor,
  start,
  move,
  undo,
  clear,
  importImage,
  encoded,
  download,
} = useBadgeCanvas(canvas, preview);

const badgeName = ref("");

const description = ref("");

const valid = computed(
  () =>
    hasPixels.value &&
    badgeName.value.trim().length > 0 &&
    description.value.trim().length > 0 &&
    !/https?:\/\/|www\./i.test(badgeName.value + description.value),
);

const purchaseLabel = computed(
  () =>
    `${t("Buy badge")} (${config.value.cost ?? "…"} ${
      config.value.currency
        ? t(
            config.value.currency.charAt(0).toUpperCase() +
              config.value.currency.slice(1),
          )
        : ""
    })`,
);

const palette = [
  "#000000",
  "#FFFFFF",
  "#808080",
  "#C0C0C0",
  "#FF0000",
  "#800000",
  "#FFFF00",
  "#808000",
  "#00FF00",
  "#008000",
  "#00FFFF",
  "#008080",
  "#0000FF",
  "#000080",
  "#FF00FF",
  "#800080",
  "#FF4500",
  "#FFA500",
  "#FFD700",
  "#F0E68C",
  "#90EE90",
  "#98FB98",
  "#AFEEEE",
  "#ADD8E6",
  "#87CEFA",
  "#6495ED",
  "#DDA0DD",
  "#EE82EE",
  "#A52A2A",
  "#D2691E",
  "#CD853F",
  "#F4A460",
  "#FFC0CB",
  "#9370DB",
  "#228B22",
  "#20B2AA",
];

const swatch =
  "relative block size-8 min-h-0 shrink-0 rounded-[3px] border-2 border-solid border-[#0e3955] p-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)] hover:border-white hover:brightness-100";

async function buy() {
  if (!valid.value || busy.value || config.value.cost === undefined) {
    return;
  }

  if (
    !window.confirm(
      t("badge_purchase_confirmation", {
        cost: config.value.cost,
        currency: config.value.currency || "",
      }),
    )
  ) {
    return;
  }

  await run(async () => {
    const badge_data = `data:image/gif;base64,${btoa(
      String.fromCharCode(...encoded()),
    )}`;

    const result = await api<{ badge_url: string }>("/badges", "POST", {
      badge_data,
      badge_name: badgeName.value,
      badge_description: description.value,
    });

    config.value.badge_url = result.data.badge_url;
  }, t("Your badge has been purchased."));
}
</script>

<template>
  <AppNotice
    :error="error || canvasError || initialError?.message"
    :fields="fields"
    :success="success"
  />

  <OfficialHelpColumns>
    <h1
      class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
    >
      {{ t("Badge drawer") }}
    </h1>

    <p class="m-0 mb-6 leading-[1.4]">
      {{
        t(
          "Draw your own 40 by 40 pixel badge, give it a name and wear it in the hotel. Click or drag on the grid to paint.",
        )
      }}
    </p>

    <div class="flex flex-wrap gap-3">
      <OfficialHelpBadgeTool
        :label="t('Pick colour')"
        icon="fa-eye-dropper"
        :pressed="copyMode"
        @click="
          copyMode = !copyMode;
          eraser = false;
        "
      />

      <OfficialHelpBadgeTool
        :label="t('Eraser')"
        icon="fa-eraser"
        :pressed="eraser"
        @click="
          eraser = !eraser;
          copyMode = false;
        "
      />

      <OfficialHelpBadgeTool
        :label="t('Import picture')"
        icon="fa-file-import"
        @click="fileInput?.click()"
      />

      <OfficialHelpBadgeTool
        :label="t('Grid')"
        icon="fa-table-cells"
        :pressed="showGrid"
        @click="showGrid = !showGrid"
      />
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="image/png,image/gif"
      hidden
      @change="importImage"
    />

    <div class="mt-6 rounded-[3px] bg-[#103960] p-3">
      <div
        class="relative mx-auto aspect-square w-full max-w-[560px] border-[3px] border-[#0e3955] [background:repeating-conic-gradient(#ffffff_0%_25%,#dde6ec_0%_50%)_0_0/5%_5%]"
      >
        <canvas
          ref="canvas"
          tabindex="0"
          width="40"
          height="40"
          class="block h-full w-full cursor-crosshair touch-none bg-transparent [image-rendering:pixelated]"
          :aria-label="t('Badge drawing area')"
          @keydown.ctrl.z.prevent="undo"
          @keydown.meta.z.prevent="undo"
          @pointerdown="start"
          @pointermove="move"
        ></canvas>

        <div
          v-if="showGrid"
          class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(12,58,101,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(12,58,101,0.25)_1px,transparent_1px)] bg-size-[2.5%_2.5%]"
          aria-hidden="true"
        ></div>
      </div>

      <p class="m-0 mt-2 text-center text-sm leading-[1.4]">
        {{ t("Tip: press Ctrl + Z to undo your last stroke.") }}
      </p>
    </div>

    <div class="mt-6 grid gap-6 min-[767px]:grid-cols-[auto_1fr]">
      <div>
        <h2 :class="officialHelpSubheading" class="mb-3">
          {{ t("Colour") }}
        </h2>

        <div class="flex items-center gap-3">
          <label
            class="relative m-0 block size-[52px] shrink-0 cursor-pointer overflow-hidden rounded-[5px] border-[3px] border-white shadow-[0_3px_0_1px_rgba(0,0,0,0.3)]"
            :style="{ backgroundColor: color }"
          >
            <span class="sr-only">{{ t("Choose colour") }}</span>
            <input
              v-model="color"
              type="color"
              class="absolute inset-0 size-full cursor-pointer opacity-0"
              @input="selectColor(color)"
            />
          </label>

          <div class="text-sm leading-[1.4]">
            <span class="block text-white uppercase">{{ color }}</span>
            {{ t("Click the square to mix any colour.") }}
          </div>
        </div>

        <h3 class="m-0 mt-4 mb-2 text-sm leading-[1.4] font-normal text-white">
          {{ t("Recent colours") }}
        </h3>

        <div class="grid w-max grid-cols-6 gap-1.5">
          <button
            v-for="item in recentColors"
            :key="item"
            type="button"
            :class="swatch"
            :style="{ backgroundColor: item }"
            :aria-label="t('Use colour :colour', { colour: item })"
            @click="selectColor(item)"
          ></button>

          <span
            v-for="index in Math.max(0, 12 - recentColors.length)"
            :key="`empty-${index}`"
            class="block size-8 rounded-[3px] border-2 border-dashed border-[#406180]"
          ></span>
        </div>
      </div>

      <div>
        <h2 :class="officialHelpSubheading" class="mb-3">
          {{ t("Palette") }}
        </h2>

        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="item in palette"
            :key="item"
            type="button"
            :class="[swatch, { 'border-white!': color === item }]"
            :style="{ backgroundColor: item }"
            :aria-label="t('Use colour :colour', { colour: item })"
            @click="selectColor(item)"
          ></button>
        </div>
      </div>
    </div>

    <div class="mt-8 flex flex-col gap-3 min-[532px]:flex-row">
      <button
        type="button"
        :class="officialHelpButtons.red"
        class="flex-1"
        @click="clear"
      >
        {{ t("Clear all") }}
      </button>

      <button
        type="button"
        :class="officialHelpButtons.yellow"
        class="flex-1"
        @click="download(badgeName)"
      >
        {{ t("Download badge") }}
      </button>
    </div>

    <template #aside>
      <OfficialHelpAside :title="t('Your badge')">
        <div
          class="rounded-[6px] border border-[#5c5c5c] bg-[#2d2d2d] p-2 text-white shadow-[0_2px_0_rgba(0,0,0,0.4)]"
          :aria-label="t('Badge preview')"
        >
          <p
            class="m-0 border-b border-[#4a4a4a] pb-1.5 text-sm leading-[1.4] font-bold"
          >
            {{ session.user?.username }}
          </p>

          <div class="mt-2 flex gap-2">
            <div
              class="flex h-[120px] w-[72px] shrink-0 items-end justify-center rounded-[4px] bg-[#1f1f1f]"
            >
              <img
                :src="avatar(session.user, { direction: 4, head_direction: 4 })"
                alt=""
                class="h-[110px] w-16 object-none [image-rendering:pixelated]"
              />
            </div>

            <div class="grid h-max grid-cols-2 gap-1">
              <div
                class="flex size-11 items-center justify-center rounded-[4px] bg-[#1f1f1f]"
              >
                <canvas
                  ref="preview"
                  width="40"
                  height="40"
                  class="block bg-transparent [image-rendering:pixelated]"
                ></canvas>
              </div>

              <span
                v-for="index in 3"
                :key="index"
                class="block size-11 rounded-[4px] bg-[#1f1f1f]"
              ></span>
            </div>
          </div>

          <div
            v-if="badgeName || description"
            class="mt-2 border-t border-[#4a4a4a] pt-1.5 text-xs leading-[1.4]"
          >
            <span class="block font-bold break-words">{{ badgeName }}</span>
            <span class="block break-words text-[#c8c8c8]">{{
              description
            }}</span>
          </div>
        </div>

        <form class="m-0 grid gap-3" @submit.prevent="buy">
          <label :class="officialHelpLabel">
            {{ t("Badge name") }}
            <input
              v-model="badgeName"
              :class="officialInput"
              class="mt-1.5"
              required
              maxlength="24"
            />
          </label>

          <label :class="officialHelpLabel">
            {{ t("Badge description") }}
            <input
              v-model="description"
              :class="officialInput"
              class="mt-1.5"
              required
              maxlength="255"
            />
          </label>

          <button
            type="submit"
            :class="officialHelpButtons.green"
            class="w-full"
            :disabled="busy || config.cost === undefined || !valid"
          >
            {{ purchaseLabel }}
          </button>

          <a
            v-if="safeUrl(config.badge_url)"
            :href="safeUrl(config.badge_url)"
            target="_blank"
            rel="noopener"
            class="text-center text-white hover:text-white hover:underline"
          >
            {{ t("View your badge") }}
          </a>
        </form>
      </OfficialHelpAside>

      <OfficialHelpAside :title="t('Good to know')">
        <ul class="m-0 list-disc pl-[26px] leading-[1.4]">
          <li>
            {{
              t("Draw something before you buy. Empty badges cannot be bought.")
            }}
          </li>
          <li>
            {{
              t(
                "Links and web addresses are not allowed in the name or description.",
              )
            }}
          </li>
          <li>
            {{ t("You can import a PNG or GIF picture as a starting point.") }}
          </li>
          <li>
            {{ t("Keep it friendly. Badges must follow the hotel rules.") }}
          </li>
        </ul>
      </OfficialHelpAside>
    </template>
  </OfficialHelpColumns>
</template>
