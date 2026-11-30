<script setup lang="ts">
import RichText from "~/components/RichText.vue";
import type { Data } from "~/utils/api";

definePageMeta({ support: "rules" });

const { t } = useLocale();

const { session } = useSession();

const { api } = useApi();

const hotel = computed(() => session.bootstrap.hotel_name);

const { data: rules, error } = await useAsyncData(
  "hotel-rules",
  async () => (await api<Data<"RuleCategory">[]>("/rules")).data,
);

useSeoMeta({ title: () => t("Hotel rules") });

const scenes = [
  "safety_tips_1.png",
  "safety_tips_2.png",
  "safety_tips_5.png",
  "safety_tips_6.png",
  "safety_tips_7.png",
];
</script>

<template>
  <AppNotice :error="error?.message" />

  <OfficialHelpColumns>
    <h1
      class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
    >
      {{ t("The :hotel Way", { hotel }) }}
    </h1>

    <p class="m-0 leading-[1.4]">
      {{
        t(
          "The :hotel Way is our code of conduct. It keeps the hotel safe, fair and fun for everyone. By playing in :hotel, you agree to follow these rules.",
          { hotel },
        )
      }}
    </p>

    <p class="m-0 mt-3 leading-[1.4] font-bold text-white">
      {{ t("In a nutshell") }}
    </p>

    <p class="m-0 mt-1 leading-[1.4] italic">
      {{
        t(
          "Be kind, play fair and keep your personal details to yourself. Read the full rules below so you know what is and is not allowed in the hotel.",
        )
      }}
    </p>

    <div
      class="mt-6 flex items-end justify-between gap-3 overflow-hidden"
      aria-hidden="true"
    >
      <img
        v-for="(scene, index) in scenes"
        :key="scene"
        :src="`/assets/images/help-center/${scene}`"
        alt=""
        class="h-[96px] w-auto shrink-0 [image-rendering:pixelated] max-[767px]:h-[72px]"
        :class="{
          'max-[531px]:hidden': index > 2,
          'max-[959px]:hidden': index > 3,
        }"
      />
    </div>

    <section
      v-for="(category, index) in rules"
      :key="category.id"
      class="mt-8 overflow-hidden rounded-[3px] bg-[#0b6395] shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
    >
      <header
        class="flex items-center gap-3 bg-[#0e3955] px-3 py-2.5 min-[532px]:px-6"
      >
        <span
          class="font-ubuntu-condensed grid size-10 shrink-0 place-items-center border-2 border-solid border-[#ffea00] bg-[#ffb900] text-2xl leading-none text-black"
          aria-hidden="true"
        >
          {{ index + 1 }}
        </span>

        <div class="min-w-0">
          <h2 :class="officialHelpHeading">{{ category.name }}</h2>

          <p
            v-if="category.description"
            class="m-0 text-sm leading-[1.4] text-[#7ecaee]"
          >
            {{ category.description }}
          </p>
        </div>
      </header>

      <ol class="m-0 list-none px-3 py-1.5 min-[532px]:px-6">
        <li
          v-for="rule in category.rules"
          :key="rule.id"
          class="flex gap-3 border-b border-solid border-[#0e3955]/60 py-2.5 leading-[1.4] last:border-b-0"
        >
          <span
            class="h-fit min-w-11 shrink-0 bg-[#0e3955] px-1.5 py-0.5 text-center text-sm leading-[1.4] font-bold text-white"
          >
            {{ rule.paragraph }}
          </span>

          <RichText
            :html="rule.rule"
            :class="officialHelpProse"
            class="min-w-0 flex-1 text-white [&_p]:m-0!"
          />
        </li>
      </ol>
    </section>

    <p v-if="!rules?.length && !error" class="m-0 leading-[1.4]">
      {{ t("The hotel rules have not been written yet.") }}
    </p>

    <hr :class="officialHelpDivider" />

    <div
      class="font-ubuntu-condensed rounded-[3px] bg-[#001726] px-6 py-4 text-xl leading-[1.25] text-white uppercase"
    >
      {{
        t(
          "Rules can change without notice. Breaking them can lead to a warning, a mute or a ban. Questions about the :hotel Way? Ask a member of staff.",
          { hotel },
        )
      }}
    </div>

    <template #aside>
      <OfficialBox :title="t('Need help?')">
        <p class="m-0 leading-[1.4]">
          {{
            t(
              "Seen someone break the rules, or stuck with a problem? Visit the help center or send our staff a ticket.",
            )
          }}
        </p>

        <NuxtLink
          to="/help-center"
          class="text-white hover:text-white hover:underline"
        >
          {{ t("Go to the help center") }}
        </NuxtLink>
      </OfficialBox>

      <OfficialBox :title="t('Stay safe')">
        <p class="m-0 leading-[1.4]">
          {{
            t(
              "Never share your password, your real name, your address or your phone number. Staff will never ask for your password.",
            )
          }}
        </p>
      </OfficialBox>
    </template>
  </OfficialHelpColumns>
</template>
