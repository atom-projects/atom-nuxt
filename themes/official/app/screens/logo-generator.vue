<script setup lang="ts">
import { renderLogo } from "~/utils/logo";
import type { Data } from "~/utils/api";

definePageMeta({ auth: true });

const { t } = useLocale();

const { api } = useApi();

const { session } = useSession();

const { busy, error, success, run } = usePage();

const font = ref("official");

const text = ref("");

const fonts = [
  "official",
  "atom",
  "sunrise",
  "marine",
  "danlie",
  "habton",
  "habton_capitalized",
  "habbo_modern",
];

function letterStyle(index: number, isSpace = false) {
  const { gap, space } = logoSpacing(font.value);

  return {
    marginLeft: index > 0 ? `${gap - 2}px` : undefined,
    width: isSpace ? `${space}px` : undefined,
  };
}

const letters = computed(() =>
  text.value
    .toLowerCase()
    .replace(/[^a-z ]/g, "")
    .split(""),
);

useSeoMeta({ title: () => t("Logo generator") });

async function generate(use: boolean) {
  await run(
    async () => {
      const canvas = await renderLogo(letters.value, font.value);

      if (use) {
        const blob = await new Promise<Blob>((resolve, reject) =>
          canvas.toBlob((value) =>
            value
              ? resolve(value)
              : reject(new Error("Could not generate this logo.")),
          ),
        );

        const data = new FormData();

        data.append("logo", blob, "logo.png");

        await api("/logo", "POST", data);

        session.bootstrap = (await api<Data<"Bootstrap">>("/bootstrap")).data;
      } else {
        const link = document.createElement("a");

        link.href = canvas.toDataURL("image/png");

        link.download = "hotel-logo.png";

        link.click();
      }
    },
    use ? "The hotel logo has been updated." : "",
  );
}
</script>

<template>
  <AppNotice :error="error" :success="success" />

  <OfficialHelpColumns>
    <h1
      class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
    >
      {{ t("Logo generator") }}
    </h1>

    <p class="m-0 mb-6 leading-[1.4]">
      {{
        t(
          "Build a hotel logo in a classic pixel font. Pick a font, type your text and see it in the header straight away.",
        )
      }}
    </p>

    <h2 :class="officialHelpSubheading" class="mb-3">
      {{ t("Pick a font") }}
    </h2>

    <div
      class="grid grid-cols-2 gap-3 min-[532px]:grid-cols-3 min-[959px]:grid-cols-4"
    >
      <button
        v-for="choice in fonts"
        :key="choice"
        type="button"
        class="flex h-24 min-h-0 items-center justify-center gap-0.5 overflow-hidden rounded-[5px] border-[3px] border-solid p-2 transition-none hover:brightness-100"
        :class="
          font === choice
            ? 'border-[#ffea00] bg-[#0b6395] shadow-[0_0_0_2px_#ffb900]'
            : 'border-[#275d8e] bg-[#103960] hover:border-[#2a9cde] hover:bg-[#0b6395]'
        "
        :aria-pressed="font === choice"
        :aria-label="choice"
        @click="font = choice"
      >
        <img
          v-for="letter in ['a', 'b', 'c']"
          :key="letter"
          :src="`/assets/images/logo-generator/${choice}/${letter}.png`"
          :alt="letter"
          class="max-h-full object-contain [image-rendering:pixelated]"
        />
      </button>
    </div>

    <label
      for="logo-text"
      :class="officialHelpSubheading"
      class="mt-6 mb-3 block"
    >
      {{ t("Type your logo text") }}
    </label>

    <input
      id="logo-text"
      v-model="text"
      maxlength="60"
      :class="officialInput"
      :placeholder="t('Type here...')"
    />

    <p class="m-0 mt-1.5 text-sm leading-[1.4]">
      {{ t("Letters a to z and spaces only. Other characters are skipped.") }}
    </p>

    <h2 :class="officialHelpSubheading" class="mt-6 mb-3">
      {{ t("Preview") }}
    </h2>

    <div class="overflow-hidden rounded-[3px] shadow-[0_2px_0_rgba(0,0,0,0.3)]">
      <div
        class="flex min-h-[90px] items-center overflow-x-auto bg-[#069] px-4 py-3"
        :aria-label="t('Logo preview')"
      >
        <div v-if="letters.length" class="flex shrink-0 gap-[2px]">
          <template v-for="(letter, index) in letters" :key="index">
            <span
              v-if="letter === ' '"
              class="shrink-0"
              :style="letterStyle(index, true)"
            ></span>

            <img
              v-else
              :src="`/assets/images/logo-generator/${font}/${letter}.png`"
              :alt="letter"
              class="max-w-none shrink-0 object-contain [image-rendering:pixelated]"
              :style="letterStyle(index)"
            />
          </template>
        </div>

        <span v-else class="text-white/70">
          {{ t("Your logo appears here.") }}
        </span>
      </div>

      <div class="h-3 bg-[#e8f0f5]" aria-hidden="true"></div>
    </div>

    <div class="mt-8 flex flex-col gap-3 min-[532px]:flex-row">
      <button
        type="button"
        :class="officialHelpButtons.yellow"
        class="flex-1"
        :disabled="busy || !letters.length"
        @click="generate(false)"
      >
        {{ t("Download logo") }}
      </button>

      <button
        v-if="session.user?.can_generate_logo"
        type="button"
        :class="officialHelpButtons.green"
        class="flex-1"
        :disabled="busy || !letters.length"
        @click="generate(true)"
      >
        {{ t("Use logo") }}
      </button>
    </div>

    <template #aside>
      <OfficialBox :title="t('How it works')">
        <ul class="m-0 list-disc pl-[26px] leading-[1.4]">
          <li>
            {{
              t(
                "Each letter is a small pixel picture, so the logo stays sharp.",
              )
            }}
          </li>
          <li>{{ t("Download saves your logo as a PNG picture.") }}</li>
          <li v-if="session.user?.can_generate_logo">
            {{
              t("Use logo replaces the hotel logo in the header for everyone.")
            }}
          </li>
          <li v-else>
            {{ t("Only staff with permission can set it as the hotel logo.") }}
          </li>
        </ul>
      </OfficialBox>
    </template>
  </OfficialHelpColumns>
</template>
