<script setup lang="ts">
const { t, locale, setLocale } = useLocale();

const { session, initialize } = useSession();

const { busy, run } = usePage();

const languages = computed(() => session.bootstrap.locales || []);

async function changeLocale(value: string) {
  await run(async () => {
    await setLocale(value);

    await initialize();
  });
}

const hotel = computed(() => session.bootstrap.hotel_name || "Atom Hotel");

const links = [
  { label: "Help center", path: "/help-center" },
  { label: "Hotel rules", path: "/help-center/rules" },
  { label: "News", path: "/community/articles" },
  { label: "Leaderboard", path: "/leaderboard" },
  { label: "Shop", path: "/shop" },
];
</script>

<template>
  <footer class="site-footer block bg-[#001726] py-3">
    <div class="mx-auto max-w-[1200px] px-3">
      <div
        class="relative text-center min-[767px]:pt-3 min-[767px]:pr-[87px] min-[767px]:pl-3 min-[767px]:text-left"
      >
        <ul class="m-0 block list-none p-0">
          <li
            v-for="link in links"
            :key="link.path"
            class="inline text-sm leading-[1.4] text-[#a1b5c8] after:mx-3 after:inline-block after:content-['⁄'] last:after:hidden"
          >
            <NuxtLink
              :to="link.path"
              class="whitespace-nowrap text-inherit hover:text-inherit"
            >
              {{ t(link.label) }}
            </NuxtLink>
          </li>
        </ul>

        <ul
          v-if="languages.length > 1"
          :aria-label="t('Language')"
          class="m-0 mt-[0.75em] flex list-none flex-wrap justify-center gap-2 p-0 min-[767px]:justify-start"
        >
          <li v-for="language in languages" :key="language.locale">
            <button
              type="button"
              :title="language.name"
              :aria-current="language.locale === locale ? 'true' : undefined"
              :disabled="busy"
              class="flex min-h-0 rounded-[2px] border-0 p-[3px]"
              :class="
                language.locale === locale
                  ? 'bg-[#1e4a6b]'
                  : 'bg-transparent opacity-60 hover:opacity-100'
              "
              @click="changeLocale(language.locale)"
            >
              <img
                :src="`/assets/images/icons/flags/${language.locale}.png`"
                alt=""
                class="block h-auto"
              />
              <span class="sr-only">{{ language.name }}</span>
            </button>
          </li>
        </ul>

        <div class="m-0 mt-[0.75em] text-xs leading-[1.4] text-[#425c73]">
          <OfficialCredits>
            © {{ new Date().getFullYear() }} {{ hotel }}
            {{
              t(
                "is a not for profit educational project & is in no way affiliated with Sulake Corporation Oy.",
              )
            }}
          </OfficialCredits>
        </div>
      </div>
    </div>
  </footer>
</template>
