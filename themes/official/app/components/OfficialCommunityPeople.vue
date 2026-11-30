<script setup lang="ts">
import type { Data } from "~/utils/api";

defineProps<{ users: Data<"PublicUser">[]; empty: string }>();

const { t } = useLocale();

const { avatar } = useSession();
</script>

<template>
  <ul
    v-if="users.length"
    class="m-0 grid list-none grid-cols-1 gap-3 p-0 min-[532px]:grid-cols-2 min-[1199px]:grid-cols-3"
  >
    <li v-for="user in users" :key="user.id" class="min-w-0">
      <NuxtLink
        :to="`/home/${encodeURIComponent(user.username)}`"
        class="group flex items-center gap-3 rounded-[3px] border border-solid border-[#2685bc]/40 bg-[#0b6395] px-3 py-2.5 text-white transition-colors duration-150 hover:border-[#53bdf9]/60 hover:bg-[#0d6ea6] hover:text-white motion-reduce:transition-none"
      >
        <span class="relative block size-[54px] shrink-0">
          <span
            class="absolute inset-0 overflow-hidden rounded-full border-2 border-solid border-[#267b91] bg-[#02353c] group-hover:border-[#53bdf9]"
          >
            <img
              class="absolute -top-0.5 left-1/2 max-w-none -translate-x-1/2 [image-rendering:pixelated]"
              :src="
                avatar(user, {
                  headonly: 1,
                  size: 'm',
                  direction: 2,
                  head_direction: 2,
                })
              "
              :alt="user.username"
            />
          </span>
          <span
            class="absolute right-0 bottom-0 block size-3 rounded-full border-2 border-solid border-[#0b6395]"
            :class="user.online ? 'bg-[#8eda55]' : 'bg-[#8a9aa6]'"
            :aria-label="t(user.online ? 'Online' : 'Offline')"
            role="img"
          ></span>
        </span>

        <span class="min-w-0">
          <strong
            class="font-ubuntu-condensed block truncate text-xl leading-[1.2] font-normal [text-shadow:0_1px_rgba(0,0,0,0.3)]"
          >
            {{ user.username }}
          </strong>
          <span class="block truncate text-sm leading-[1.4] text-[#7ecaee]">
            {{ user.motto || t("No motto") }}
          </span>
        </span>
      </NuxtLink>
    </li>
  </ul>

  <p v-else class="m-0 leading-[1.4] text-[#7ecaee] italic">{{ empty }}</p>
</template>
