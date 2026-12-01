<script setup lang="ts">
type Sprite = [string, string];

type Icon = { idle: Sprite; hover: Sprite; active: Sprite };

const { t } = useLocale();

const route = useRoute();

const { session } = useSession();

const { open: appOpen } = useOfficialAppModal();

const airEnabled = computed(() => !!session.bootstrap.clients?.air_enabled);

const { hotel, logo } = useOfficialBrand();

const menuOpen = ref(false);

const menuButton = ref<HTMLButtonElement>();

const sidebar = ref<HTMLElement>();

const closeButton = ref<HTMLButtonElement>();

useOfficialScrollLock(menuOpen);

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  },
);

watch(menuOpen, async (open) => {
  await nextTick();

  (open ? closeButton.value : menuButton.value)?.focus();
});

function closeMenu() {
  menuOpen.value = false;
}

// Keep keyboard focus inside the open sidebar.
function keepFocus(event: KeyboardEvent) {
  if (event.key === "Escape") {
    closeMenu();

    return;
  }

  if (event.key !== "Tab" || !sidebar.value) {
    return;
  }

  const items = [
    ...sidebar.value.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    ),
  ];

  const first = items[0];

  const last = items[items.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();

    last?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();

    first?.focus();
  }
}

function openApp() {
  menuOpen.value = false;

  appOpen.value = true;
}

const arrowButton =
  "relative mt-[7px] mb-3 inline-block rounded-l-[5px] rounded-r-none border-2 border-r border-solid px-3 py-1.5 text-sm leading-[1.2] font-normal uppercase shadow-none transition-none drop-shadow-[-1px_4px_0_rgba(0,0,0,0.3)] before:absolute before:-top-0.5 before:-right-[41px] before:block before:border-[20px] before:border-solid before:border-transparent before:content-[''] after:absolute after:top-0 after:-right-9 after:block after:border-[18px] after:border-solid after:border-transparent after:content-[''] active:translate-y-0.5 active:drop-shadow-[-1px_2px_0_rgba(0,0,0,0.3)]";

const arrowText = "relative block pr-[27px] text-right leading-[26px]";

const arrowIcon =
  "official-sprite absolute top-1/2 right-0 -mt-[13px] block h-[26px] w-[21px] [--sprite-2x:-232px_-461px] [--sprite:-1188px_-1084px]";

const icons = {
  home: {
    idle: ["-552px -359px", "-278px -461px"],
    hover: ["-576px -359px", "-301px -461px"],
    active: ["-354px -286px", "-324px -461px"],
  },
  community: {
    idle: ["-434px -588px", "-347px -461px"],
    hover: ["-458px -588px", "-370px -461px"],
    active: ["-482px -588px", "-393px -461px"],
  },
  shop: {
    idle: ["-602px -588px", "-508px -461px"],
    hover: ["-626px -588px", "-531px -461px"],
    active: ["-650px -588px", "-554px -461px"],
  },
  help: {
    idle: ["-506px -588px", "-416px -461px"],
    hover: ["-530px -588px", "-439px -461px"],
    active: ["-554px -588px", "-462px -461px"],
  },
} satisfies Record<string, Icon>;

const links = computed(() =>
  [
    {
      label: "Home",
      path: session.user ? "/user/me" : "/",
      section: session.user ? "/user/" : "/",
      icon: icons.home,
    },
    {
      label: "Community",
      path: "/community/articles",
      section: "/community",
      icon: icons.community,
    },
    { label: "Shop", path: "/shop", section: "/shop", icon: icons.shop },
    {
      label: "Help center",
      path: "/help-center",
      section: "/help-center",
      icon: icons.help,
    },
    {
      label: "Leaderboard",
      path: "/leaderboard",
      section: "/leaderboard",
      icon: icons.shop,
    },
  ].map((link) => ({
    ...link,
    active:
      link.section === "/"
        ? route.path === "/"
        : route.path.startsWith(link.section) ||
          (link.icon === icons.home &&
            /^\/(home\/|draw-badge|logo-generator)/.test(route.path)),
  })),
);

function spriteStyle(icon: Icon, active: boolean) {
  const idle = active ? icon.active : icon.idle;

  return {
    "--icon": idle[0],
    "--icon-2x": idle[1],
    "--icon-hover": icon.hover[0],
    "--icon-hover-2x": icon.hover[1],
  };
}
</script>

<template>
  <nav
    class="relative z-[100] bg-white/90 before:absolute before:-bottom-0.5 before:block before:h-0.5 before:w-full before:bg-[linear-gradient(rgba(0,0,0,0.3),transparent)] before:content-['']"
    :aria-label="t('Main menu')"
  >
    <div class="mx-auto flex h-[50px] items-center px-3 min-[767px]:hidden">
      <button
        ref="menuButton"
        type="button"
        class="font-ubuntu-condensed flex min-h-0 cursor-pointer items-center gap-2 rounded-none border-0 bg-transparent p-1 text-lg leading-none font-normal text-[#036] uppercase shadow-none transition-none hover:text-[#09c] hover:brightness-100"
        aria-controls="official-mobile-menu"
        :aria-expanded="menuOpen"
        @click="menuOpen = true"
      >
        <svg
          class="size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        {{ t("Menu") }}
      </button>
    </div>

    <ul
      class="m-0 mx-auto flex min-h-[70px] w-full max-[766px]:hidden max-w-[1200px] list-none items-center justify-around px-3 py-0 min-[767px]:flex-wrap min-[767px]:gap-y-1.5 min-[767px]:py-1.5 min-[1199px]:flex-nowrap min-[1199px]:justify-between"
    >
      <li
        v-for="link in links"
        :key="link.path"
        class="px-1.5 text-center min-[1199px]:text-left"
      >
        <NuxtLink
          :to="link.path"
          class="group font-ubuntu-condensed block text-xs leading-[1.4] uppercase hover:text-[#999] active:text-[#09c] min-[1199px]:flex min-[1199px]:items-center min-[1199px]:text-xl min-[1199px]:leading-[1.4]"
          :class="link.active ? 'text-[#09c]' : 'text-[#036]'"
        >
          <span
            class="official-sprite mx-auto mb-[3px] block size-[22px] align-middle [--sprite-2x:var(--icon-2x)] [--sprite:var(--icon)] group-hover:[--sprite-2x:var(--icon-hover-2x)] group-hover:[--sprite:var(--icon-hover)] min-[1199px]:mx-0 min-[1199px]:mr-1.5 min-[1199px]:mb-0 min-[1199px]:inline-block min-[1199px]:shrink-0"
            :style="spriteStyle(link.icon, link.active)"
            aria-hidden="true"
          ></span>
          {{ t(link.label) }}
        </NuxtLink>
      </li>

      <li
        v-if="session.user"
        class="hidden pl-1.5 text-left min-[767px]:list-item min-[767px]:pr-0"
      >
        <button
          v-if="airEnabled"
          type="button"
          :class="arrowButton"
          class="mr-[19px] border-[#ffea00] bg-[#ffb900] text-black before:border-l-[#ffea00] after:border-l-[#ffb900] hover:border-[#fffd70] hover:bg-[#ffd400] hover:text-black hover:brightness-100 hover:before:border-l-[#fffd70] hover:after:border-l-[#ffd400] active:border-[#ffce37] active:bg-[#f89400] active:before:border-l-[#ffce37] active:after:border-l-[#f89400]"
          @click="appOpen = true"
        >
          <span :class="arrowText">
            {{ t("Play in app") }}
            <span :class="arrowIcon" aria-hidden="true"></span>
          </span>
        </button>

        <NuxtLink
          to="/game/nitro"
          :class="arrowButton"
          class="mr-[19px] ml-1.5 border-[#8eda55] bg-[#00813e] text-white before:border-l-[#8eda55] after:border-l-[#00813e] hover:border-[#b9f373] hover:bg-[#00ab54] hover:text-white hover:before:border-l-[#b9f373] hover:after:border-l-[#00ab54] active:border-[#5abb37] active:bg-[#006743] active:before:border-l-[#5abb37] active:after:border-l-[#006743]"
        >
          <span :class="arrowText">
            {{ t("Play in browser") }}
            <span :class="arrowIcon" aria-hidden="true"></span>
          </span>
        </NuxtLink>
      </li>

      <li class="px-1.5">
        <OfficialLanguageMenu />
      </li>
    </ul>

    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-200"
        leave-active-class="transition-opacity duration-150"
        enter-from-class="opacity-0"
        leave-to-class="opacity-0"
      >
        <div
          v-if="menuOpen"
          class="fixed inset-0 z-[1050] bg-[#1a1a1a]/60 backdrop-blur-[2px] min-[767px]:hidden"
          @click="closeMenu"
        ></div>
      </Transition>

      <Transition
        enter-active-class="transition-transform duration-200 ease-out"
        leave-active-class="transition-transform duration-150 ease-in"
        enter-from-class="-translate-x-full"
        leave-to-class="-translate-x-full"
      >
        <div
          v-if="menuOpen"
          id="official-mobile-menu"
          ref="sidebar"
          role="dialog"
          aria-modal="true"
          :aria-label="t('Menu')"
          class="official-page font-ubuntu fixed inset-y-0 left-0 z-[1051] flex w-[min(300px,85vw)] flex-col overflow-y-auto bg-[#ececec] shadow-[4px_0_12px_rgba(0,0,0,0.35)] min-[767px]:hidden"
          @keydown="keepFocus"
        >
          <div
            class="flex min-h-[70px] items-center justify-between gap-3 bg-[#069] px-4"
          >
            <img
              :src="logo"
              :alt="hotel"
              class="max-h-[46px] [image-rendering:pixelated]"
            />

            <button
              ref="closeButton"
              type="button"
              class="flex size-9 min-h-0 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-solid border-white/70 bg-transparent p-0 text-white shadow-none transition-none hover:bg-white/10 hover:text-white hover:brightness-100"
              :aria-label="t('Close')"
              @click="closeMenu"
            >
              <svg
                class="size-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"
                />
              </svg>
            </button>
          </div>

          <ul class="m-0 list-none p-0 py-2">
            <li v-for="link in links" :key="link.path">
              <NuxtLink
                :to="link.path"
                :aria-current="link.active ? 'page' : undefined"
                class="group font-ubuntu-condensed flex items-center gap-3 border-l-4 border-solid px-4 py-3 text-xl leading-none uppercase hover:bg-black/5"
                :class="
                  link.active
                    ? 'border-[#09c] bg-white/70 text-[#09c] hover:text-[#09c]'
                    : 'border-transparent text-[#036] hover:text-[#036]'
                "
              >
                <span
                  class="official-sprite block size-[22px] shrink-0 [--sprite-2x:var(--icon-2x)] [--sprite:var(--icon)] group-hover:[--sprite-2x:var(--icon-hover-2x)] group-hover:[--sprite:var(--icon-hover)]"
                  :style="spriteStyle(link.icon, link.active)"
                  aria-hidden="true"
                ></span>
                {{ t(link.label) }}
              </NuxtLink>
            </li>
          </ul>

          <div
            v-if="session.user"
            class="flex flex-col gap-2 border-t border-solid border-black/10 px-4 py-4"
          >
            <button
              v-if="airEnabled"
              type="button"
              class="font-ubuntu-condensed block min-h-0 w-full rounded-[5px] border-2 border-solid border-[#ffea00] bg-[#ffb900] px-3 py-2 text-center text-lg leading-[1.2] font-normal text-black uppercase shadow-[0_3px_0_rgba(0,0,0,0.3)] transition-none hover:bg-[#ffd400] hover:text-black hover:brightness-100"
              @click="openApp"
            >
              {{ t("Play in app") }}
            </button>

            <NuxtLink
              to="/game/nitro"
              class="font-ubuntu-condensed block rounded-[5px] border-2 border-solid border-[#8eda55] bg-[#00813e] px-3 py-2 text-center text-lg leading-[1.2] text-white uppercase shadow-[0_3px_0_rgba(0,0,0,0.3)] hover:bg-[#00ab54] hover:text-white"
            >
              {{ t("Play in browser") }}
            </NuxtLink>
          </div>

          <div class="border-t border-solid border-black/10 py-3">
            <h2
              class="font-ubuntu-condensed m-0 px-5 pb-1 text-sm font-normal text-[#5a7a93] uppercase"
            >
              {{ t("Language") }}
            </h2>

            <OfficialLanguageMenu list />
          </div>
        </div>
      </Transition>
    </Teleport>
  </nav>
</template>
