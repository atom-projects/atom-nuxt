<script setup lang="ts">
import type { Data } from "~/utils/api";

defineProps<{ user: Data<"PublicUser">; role?: string | null }>();

const { t } = useLocale();

const { avatar } = useSession();
</script>

<template>
  <NuxtLink
    :to="`/home/${encodeURIComponent(user.username)}`"
    class="flex h-[120px] min-w-0 overflow-hidden rounded-[3px] border-2 border-solid border-[#2685bc] bg-[#0b6395] text-white shadow-[3px_3px_0_rgba(0,0,0,0.3)] hover:bg-[#0d6ea6] hover:text-white"
  >
    <span
      class="relative block w-[88px] shrink-0 bg-[#0e3955] after:absolute after:bottom-2 after:left-1/2 after:h-2.5 after:w-10 after:-translate-x-1/2 after:rounded-[50%] after:bg-black/25 after:content-['']"
    >
      <img
        class="absolute bottom-3 left-1/2 z-10 max-w-none -translate-x-1/2 [image-rendering:pixelated]"
        :src="avatar(user, { direction: 2, head_direction: 2, size: 'm' })"
        :alt="user.username"
      />
    </span>

    <span class="flex min-w-0 flex-1 flex-col justify-center gap-1 px-3 py-2">
      <strong
        class="font-ubuntu-condensed block truncate text-[22px] leading-[1.2] font-normal [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ user.username }}
      </strong>

      <span v-if="role" class="block truncate text-sm leading-[1.4] text-white">
        {{ role }}
      </span>

      <span
        class="line-clamp-2 text-sm leading-[1.4] break-words"
        :class="user.motto ? 'text-[#7ecaee]' : 'text-[#7ecaee]/60 italic'"
      >
        {{ user.motto || t("No motto") }}
      </span>

      <span
        class="flex items-center gap-1.5 text-xs leading-[1.4] text-[#b5d9ef]"
      >
        <span
          class="block size-2 shrink-0 rounded-full"
          :class="user.online ? 'bg-[#8eda55]' : 'bg-[#5f7f96]'"
          aria-hidden="true"
        ></span>
        {{ t(user.online ? "Online" : "Offline") }}
      </span>
    </span>
  </NuxtLink>
</template>
