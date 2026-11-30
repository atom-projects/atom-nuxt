<script setup lang="ts">
import { contributors, translators } from "~/utils/credits";

const { t } = useLocale();

const { hotel } = useOfficialBrand();

const dialog = ref<HTMLDialogElement>();

const open = ref(false);

useOfficialScrollLock(open);

const heading =
  "font-ubuntu-condensed m-0 mb-2 text-xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]";

const row =
  "flex items-baseline justify-between gap-4 border-b border-solid border-[#0e3955] py-2 last:border-0 max-[531px]:flex-col max-[531px]:gap-0.5";
</script>

<template>
  <button
    type="button"
    class="m-0 inline cursor-pointer rounded-none border-0 bg-transparent p-0 text-left text-xs leading-[1.4] font-normal text-[#425c73] hover:text-[#a1b5c8] hover:brightness-100"
    @click="
      dialog?.showModal();
      open = true;
    "
  >
    <slot />
  </button>

  <dialog
    ref="dialog"
    class="credits-dialog official-page font-ubuntu m-auto max-h-[85vh] w-[calc(100%-24px)] max-w-[500px] overflow-hidden rounded-[10px] border-[3px] border-solid border-[#2685bc] bg-[#006392] p-0 text-base leading-[1.4] text-[#7ecaee] shadow-[0_1px_2px_rgba(0,0,0,0.3)] backdrop:bg-[#0c3a65]/90 open:flex open:flex-col"
    :aria-label="hotel"
    @click="$event.target === dialog && dialog?.close()"
    @close="open = false"
  >
    <h3
      class="font-ubuntu-condensed relative m-0 shrink-0 rounded-[8px] bg-[#0e3955] px-10 text-center text-2xl leading-[42px] font-normal text-white normal-case [text-shadow:0_1px_#000]"
    >
      {{ hotel }}

      <button
        type="button"
        class="official-sprite absolute top-[11px] right-3 block size-5 min-h-0 rounded-none border-0 bg-transparent p-0 hover:brightness-100 [--sprite-2x:-152px_-508px] [--sprite:-762px_-588px]"
        :aria-label="t('Close')"
        @click="dialog?.close()"
      ></button>
    </h3>

    <div class="grid gap-6 overflow-y-auto p-6">
      <p class="m-0 leading-[1.4]">
        {{
          t(
            "Thank you for playing :hotel. We have put a lot of effort into making the hotel what it is, and we truly appreciate you being here",
            { hotel },
          )
        }}
      </p>

      <p class="m-0 leading-[1.4]">
        {{ t(":hotel is driven by Atom CMS made by:", { hotel }) }}
        <a
          href="https://devbest.com/threads/atom-cms-a-multi-theme-cms.93034/"
          target="_blank"
          rel="noopener"
          class="text-white"
        >
          Object
        </a>
      </p>

      <section>
        <h4 :class="heading">{{ t("Credits:") }}</h4>

        <ul class="m-0 list-none p-0 text-sm">
          <li
            v-for="[name, contribution] in contributors"
            :key="name"
            :class="row"
          >
            <strong class="shrink-0 font-bold text-white">{{ name }}</strong>
            <span class="text-right max-[531px]:text-left">
              {{ t(contribution || "") }}
            </span>
          </li>
        </ul>
      </section>

      <section>
        <h4 :class="heading">{{ t("Translations") }}</h4>

        <ul class="m-0 list-none p-0 text-sm">
          <li
            v-for="[language, names] in translators"
            :key="language"
            :class="row"
          >
            <strong class="shrink-0 font-bold text-white">
              {{ t(language || "") }}
            </strong>
            <span class="text-right max-[531px]:text-left">{{ names }}</span>
          </li>
        </ul>
      </section>
    </div>
  </dialog>
</template>
