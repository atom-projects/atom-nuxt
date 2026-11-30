<script setup lang="ts">
import type { Data } from "~/utils/api";

defineProps<{ users: Data<"PublicUser">[]; empty: string }>();

const { t } = useLocale();

const { avatar } = useSession();
</script>

<template>
  <div
    class="relative overflow-hidden rounded-[3px] border-2 border-solid border-[#2685bc] shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
  >
    <div class="official-room-wall absolute inset-x-0 top-0 h-[170px]"></div>
    <div
      class="official-room-floor absolute inset-x-0 top-[170px] bottom-0"
    ></div>

    <div
      v-if="$slots.wall"
      class="relative flex items-center gap-3 px-4 pt-4 min-[532px]:px-5"
    >
      <slot name="wall" />
    </div>

    <ul
      v-if="users.length"
      class="relative m-0 flex min-h-[260px] list-none flex-wrap items-end justify-center gap-x-4 gap-y-6 px-4 pt-10 pb-5 max-[531px]:min-h-[190px] max-[531px]:gap-x-2 max-[531px]:pt-8"
    >
      <li v-for="user in users" :key="user.id">
        <NuxtLink
          :to="`/home/${encodeURIComponent(user.username)}`"
          class="group relative flex flex-col items-center text-white hover:text-white"
        >
          <span
            class="pointer-events-none absolute -top-3 left-1/2 z-20 w-max max-w-[190px] -translate-x-1/2 -translate-y-full border border-solid border-black bg-white px-2.5 py-1 text-center text-[13px] leading-[1.3] text-black opacity-0 shadow-[0_2px_0_rgba(0,0,0,0.3)] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-[6px] after:border-solid after:border-transparent after:border-t-black after:content-[''] motion-reduce:transition-none"
          >
            {{ user.motto || t("No motto") }}
          </span>

          <span
            class="relative block after:absolute after:bottom-1 after:left-1/2 after:h-4 after:w-16 after:-translate-x-1/2 after:rounded-[50%] after:bg-black/30 after:content-[''] max-[531px]:after:h-2.5 max-[531px]:after:w-9"
          >
            <img
              class="relative z-10 block h-[220px] w-[128px] max-w-none [image-rendering:pixelated] max-[531px]:h-[110px] max-[531px]:w-16"
              :src="
                avatar(user, {
                  direction: 3,
                  head_direction: 3,
                  size: 'l',
                  ...(user.online ? { action: 'wav' } : {}),
                })
              "
              :alt="user.username"
            />
          </span>

          <span
            class="relative z-10 -mt-1 flex max-w-[150px] items-center gap-1.5 bg-black/75 px-2 py-0.5 text-[13px] leading-[1.4] group-hover:bg-black max-[531px]:max-w-[90px] max-[531px]:text-xs"
          >
            <span
              class="block size-2 shrink-0 rounded-full"
              :class="user.online ? 'bg-[#8eda55]' : 'bg-[#8a9aa6]'"
              :aria-label="t(user.online ? 'Online' : 'Offline')"
              role="img"
            ></span>
            <span class="truncate">{{ user.username }}</span>
          </span>
        </NuxtLink>
      </li>
    </ul>

    <div
      v-else
      class="relative flex min-h-[150px] items-end justify-center pb-8"
    >
      <p
        class="m-0 border-2 border-solid border-[#4d3b21] bg-[#a8783c] px-4 py-1.5 text-sm leading-[1.4] text-[#fff3dc] italic shadow-[0_3px_0_rgba(0,0,0,0.35)]"
      >
        {{ empty }}
      </p>
    </div>
  </div>
</template>
