<script setup lang="ts">
type Sprite = [string, string];

type Icon = { idle: Sprite; hover: Sprite; size: string; offset: string };

const { t } = useLocale();

const { session, avatar } = useSession();

const { logout } = useLogout();

const { safeUrl } = useApi();

const open = ref(false);

const root = ref<HTMLElement>();

const username = computed(() => session.user?.username || "");

const head = computed(() =>
  avatar(session.user, {
    headonly: 1,
    size: "m",
    direction: 2,
    head_direction: 2,
  }),
);

const icons = {
  profile: {
    idle: ["-375px -334px", "-249px -508px"],
    hover: ["-376px -192px", "-211px -508px"],
    size: "h-5 w-[18px]",
    offset: "-mt-2.5",
  },
  settings: {
    idle: ["-392px -612px", "-306px -508px"],
    hover: ["-352px -612px", "-178px -168px"],
    size: "size-[18px]",
    offset: "-mt-[9px]",
  },
  help: {
    idle: ["-272px -612px", "-488px -297px"],
    hover: ["-232px -612px", "-450px -297px"],
    size: "size-[18px]",
    offset: "-mt-[9px]",
  },
  logout: {
    idle: ["-332px -612px", "-159px -168px"],
    hover: ["-292px -612px", "-159px -111px"],
    size: "size-[18px]",
    offset: "-mt-[9px]",
  },
} satisfies Record<string, Icon>;

const links = computed(() =>
  [
    {
      label: "View my public profile",
      path: `/home/${encodeURIComponent(username.value)}`,
      icon: icons.profile,
    },
    { label: "Settings", path: "/user/settings/account", icon: icons.settings },
    { label: "Badge drawer", path: "/draw-badge", icon: icons.profile },
    session.bootstrap.viewer?.can_generate_logo && {
      label: "Logo generator",
      path: "/logo-generator",
      icon: icons.settings,
    },
    session.bootstrap.viewer?.can_show_housekeeping_link &&
      safeUrl(session.bootstrap.housekeeping_url) && {
        label: "Housekeeping",
        path: safeUrl(session.bootstrap.housekeeping_url),
        icon: icons.settings,
        external: true,
      },
    { label: "Help", path: "/help-center", icon: icons.help },
  ].filter((item) => !!item),
);

function iconStyle(icon: Icon) {
  return {
    "--icon": icon.idle[0],
    "--icon-2x": icon.idle[1],
    "--icon-hover": icon.hover[0],
    "--icon-hover-2x": icon.hover[1],
  };
}

const link =
  "group font-ubuntu-condensed relative block w-full rounded-none border-0 bg-transparent py-1.5 pr-0 pl-6 text-left text-base leading-[22px] font-normal text-white uppercase hover:text-[#999] hover:brightness-100 active:text-[#09c]";

const sprite =
  "official-sprite absolute top-1/2 left-0 block [--sprite-2x:var(--icon-2x)] [--sprite:var(--icon)] group-hover:[--sprite-2x:var(--icon-hover-2x)] group-hover:[--sprite:var(--icon-hover)]";

function closeOutside(event: MouseEvent) {
  if (!root.value?.contains(event.target as Node)) {
    open.value = false;
  }
}

onMounted(() => document.addEventListener("click", closeOutside));

onBeforeUnmount(() => document.removeEventListener("click", closeOutside));

watch(
  () => useRoute().fullPath,
  () => {
    open.value = false;
  },
);
</script>

<template>
  <div
    ref="root"
    class="relative -mr-3 ml-auto w-[190px] self-start min-[532px]:w-[240px]"
    @keydown.esc="open = false"
  >
    <div class="absolute top-0 left-0 z-[201] w-full px-3 min-[532px]:px-6">
      <button
        type="button"
        class="relative flex h-[70px] w-full items-center justify-start rounded-none border-0 bg-transparent p-0 text-white hover:brightness-100"
        :aria-expanded="open"
        @click="open = !open"
      >
        <span
          class="font-ubuntu-condensed block w-[145px] rounded-[3px] border-2 border-solid border-[#267b91] bg-[#02353c] py-[5px] pr-[39px] pl-3 text-base leading-[1.4] text-white uppercase shadow-[0_1px_0_2px_rgba(0,0,0,0.3)] min-[532px]:w-[171px]"
        >
          <span
            class="relative block truncate pl-6 text-right leading-[22px] normal-case"
          >
            <span
              class="official-sprite absolute top-1/2 left-0 -mt-[9px] block size-[18px] transition-transform duration-300 [--sprite-2x:-431px_-297px] [--sprite:-212px_-612px]"
              :class="{ 'rotate-180': open }"
              aria-hidden="true"
            ></span>
            {{ username }}
          </span>
        </span>

        <span
          class="absolute top-[3px] -right-1.5 block before:absolute before:top-1.5 before:left-0 before:size-[46px] before:rounded-full before:border-2 before:border-solid before:border-[#267b91] before:bg-[#02353c] before:shadow-[0_1px_0_2px_rgba(0,0,0,0.3)] before:content-['']"
        >
          <img
            :src="head"
            :alt="username"
            class="relative block h-[62px] w-[54px]"
          />
        </span>
      </button>
    </div>

    <ul
      class="absolute top-0 z-[200] m-0 w-full list-none overflow-hidden rounded-[10px] bg-black/90 p-0 transition-[max-height,opacity] duration-200 ease-out"
      :class="
        open
          ? 'max-h-[400px] opacity-100'
          : 'pointer-events-none max-h-0 opacity-0'
      "
    >
      <li
        v-for="item in links"
        :key="item.path"
        class="px-3 pt-px first:pt-[70px] min-[532px]:px-6"
      >
        <NuxtLink :to="item.path" :external="item.external" :class="link">
          <span
            :class="[sprite, item.icon.size, item.icon.offset]"
            :style="iconStyle(item.icon)"
            aria-hidden="true"
          ></span>
          {{ t(item.label) }}
        </NuxtLink>
      </li>

      <li class="px-3 pt-px pb-3 min-[532px]:px-6">
        <button type="button" :class="link" @click="logout">
          <span
            :class="[sprite, icons.logout.size, icons.logout.offset]"
            :style="iconStyle(icons.logout)"
            aria-hidden="true"
          ></span>
          {{ t("Logout") }}
        </button>
      </li>
    </ul>
  </div>
</template>
