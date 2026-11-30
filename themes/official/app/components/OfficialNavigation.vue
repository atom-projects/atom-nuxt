<script setup lang="ts">
type Sprite = [string, string];

type Icon = { idle: Sprite; hover: Sprite; active: Sprite };

const { t } = useLocale();

const route = useRoute();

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
    { label: "Home", path: "/", section: "/", icon: icons.home },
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
        : route.path.startsWith(link.section),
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
            class="habbo-sprite mx-auto mb-[3px] block size-[22px] align-middle [--sprite-2x:var(--icon-2x)] [--sprite:var(--icon)] group-hover:[--sprite-2x:var(--icon-hover-2x)] group-hover:[--sprite:var(--icon-hover)] min-[1199px]:mx-0 min-[1199px]:mr-1.5 min-[1199px]:mb-0 min-[1199px]:inline-block min-[1199px]:shrink-0"
            :style="spriteStyle(link.icon, link.active)"
            aria-hidden="true"
          ></span>
          {{ t(link.label) }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
