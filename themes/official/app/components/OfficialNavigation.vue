<script setup lang="ts">
type Sprite = [string, string];

type Icon = { idle: Sprite; hover: Sprite; active: Sprite };

const { t } = useLocale();

const route = useRoute();

const { session } = useSession();

const { open: appOpen } = useOfficialAppModal();

const airEnabled = computed(() => !!session.bootstrap.clients?.air_enabled);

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
  >
    <ul
      class="m-0 mx-auto flex min-h-[70px] w-full max-w-[1200px] list-none items-center justify-around px-3 py-0 min-[767px]:flex-wrap min-[767px]:gap-y-1.5 min-[767px]:py-1.5 min-[1199px]:flex-nowrap min-[1199px]:justify-between"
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
  </nav>
</template>
