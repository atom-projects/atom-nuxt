<script setup lang="ts">
defineProps<{ list?: boolean }>();

const { t, locale, setLocale } = useLocale();

const { session, initialize } = useSession();

const { busy, run } = usePage();

const open = ref(false);

const root = ref<HTMLElement>();

const button = ref<HTMLButtonElement>();

// Each language is shown in its own language, so visitors can find theirs on any page.
const names: Record<string, string> = {
  en: "English",
  da: "Dansk",
  fi: "Suomi",
  de: "Deutsch",
  fr: "Français",
  tr: "Türkçe",
  se: "Svenska",
  nl: "Nederlands",
  br: "Português (Brasil)",
  it: "Italiano",
  es: "Español",
  no: "Norsk",
};

const tags: Record<string, string> = { se: "sv", br: "pt-BR" };

const languages = computed(() =>
  (session.bootstrap.locales || []).map((language) => ({
    code: language.locale,
    name: names[language.locale] ?? language.name,
  })),
);

const current = computed(
  () =>
    languages.value.find((language) => language.code === locale.value)?.name ??
    locale.value.toUpperCase(),
);

function closeOutside(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) {
    open.value = false;
  }
}

function close() {
  open.value = false;

  button.value?.focus();
}

async function choose(code: string) {
  open.value = false;

  if (code === locale.value) {
    return;
  }

  await run(async () => {
    await setLocale(code);

    await initialize();
  });
}

onMounted(() => document.addEventListener("pointerdown", closeOutside));

onBeforeUnmount(() =>
  document.removeEventListener("pointerdown", closeOutside),
);
</script>

<template>
  <ul
    v-if="list && languages.length > 1"
    class="m-0 list-none p-0"
    :aria-label="t('Language')"
  >
    <li v-for="language in languages" :key="language.code">
      <button
        type="button"
        :lang="tags[language.code] ?? language.code"
        :aria-current="language.code === locale ? 'true' : undefined"
        :disabled="busy"
        class="font-ubuntu-condensed flex min-h-0 w-full cursor-pointer items-center justify-start gap-3 rounded-none border-0 bg-transparent px-5 py-2 text-left text-base leading-[22px] font-normal uppercase shadow-none transition-none hover:bg-black/5 hover:brightness-100"
        :class="
          language.code === locale
            ? 'text-[#09c] hover:text-[#09c]'
            : 'text-[#036] hover:text-[#036]'
        "
        @click="choose(language.code)"
      >
        <img
          :src="`/assets/images/icons/flags/${language.code}.png`"
          alt=""
          class="block h-auto shrink-0"
        />
        {{ language.name }}
      </button>
    </li>
  </ul>

  <div
    v-else-if="languages.length > 1"
    ref="root"
    class="relative"
    @keydown.esc="close"
  >
    <button
      ref="button"
      type="button"
      class="font-ubuntu-condensed flex min-h-0 cursor-pointer items-center gap-1.5 rounded-none border-0 bg-transparent p-0 text-xs leading-[1.4] font-normal text-[#036] uppercase shadow-none transition-none hover:text-[#999] hover:brightness-100 min-[1199px]:text-xl"
      aria-haspopup="true"
      :aria-expanded="open"
      aria-controls="official-language-menu"
      :aria-label="`${t('Language')}: ${current}`"
      :disabled="busy"
      @click="open = !open"
    >
      <img
        :src="`/assets/images/icons/flags/${locale}.png`"
        alt=""
        class="block h-auto"
      />
      <span class="hidden min-[1199px]:inline">{{ current }}</span>
      <svg
        class="size-4 transition-transform duration-200"
        :class="{ 'rotate-180': open }"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fill-rule="evenodd"
          d="M5.293 7.293a1 1 0 0 1 1.414 0L10 10.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 0-1.414Z"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <Transition
      enter-active-class="transition-opacity duration-150"
      leave-active-class="transition-opacity duration-150"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <ul
        v-show="open"
        id="official-language-menu"
        :aria-label="t('Language')"
        class="absolute top-[calc(100%+10px)] right-0 z-[300] m-0 max-h-[70vh] w-max min-w-[190px] list-none overflow-y-auto rounded-[10px] bg-black/90 p-2 shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
      >
        <li v-for="language in languages" :key="language.code">
          <button
            type="button"
            :lang="tags[language.code] ?? language.code"
            :aria-current="language.code === locale ? 'true' : undefined"
            class="font-ubuntu-condensed flex min-h-0 w-full cursor-pointer items-center justify-start gap-2.5 rounded-[5px] border-0 bg-transparent px-3 py-1.5 text-left text-base leading-[22px] font-normal uppercase shadow-none transition-none hover:bg-white/10 hover:brightness-100"
            :class="
              language.code === locale
                ? 'text-[#ffea00] hover:text-[#ffea00]'
                : 'text-white hover:text-white'
            "
            @click="choose(language.code)"
          >
            <img
              :src="`/assets/images/icons/flags/${language.code}.png`"
              alt=""
              class="block h-auto shrink-0"
            />
            {{ language.name }}
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>
