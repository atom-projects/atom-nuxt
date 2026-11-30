<script setup lang="ts">
import type { Data } from "~/utils/api";

const props = defineProps<{
  user: Data<"PublicUser">;
  background?: string | null;
  role?: string | null;
}>();

const { t } = useLocale();

const { safeUrl } = useApi();

const { avatar } = useSession();

const backgroundImage = computed(() => {
  const image = props.background || "/assets/images/staff-bg.png";

  const url = safeUrl(
    /^https?:/.test(image) || image.startsWith("/")
      ? image
      : `/assets/images/${image}`,
  );

  return url ? `url('${url}')` : undefined;
});
</script>

<template>
  <NuxtLink
    :to="`/home/${encodeURIComponent(user.username)}`"
    class="relative flex min-h-[96px] items-center gap-3 overflow-hidden rounded-[3px] bg-[#069] bg-cover bg-center p-3 text-white shadow-[0_1px_2px_rgba(0,0,0,0.3)] [image-rendering:pixelated] hover:text-white"
    :style="{ backgroundImage }"
  >
    <span
      class="relative block size-[72px] shrink-0 overflow-hidden rounded-full border-2 border-solid border-[#267b91] bg-[#02353c] shadow-[0_1px_0_2px_rgba(0,0,0,0.3)]"
    >
      <img
        class="absolute -top-2 left-1/2 max-w-none -translate-x-1/2"
        :src="avatar(user)"
        :alt="user.username"
      />
    </span>

    <span
      class="block min-w-0 flex-1 rounded-[3px] bg-black/50 px-3 py-1.5 leading-[1.4]"
    >
      <strong
        class="font-ubuntu-condensed block truncate text-2xl leading-[1.2] font-normal [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ user.username }}
      </strong>

      <span class="block truncate text-sm text-[#7ecaee]">
        {{ user.motto || t("No motto") }}
      </span>

      <span
        class="mt-0.5 flex items-center gap-1.5 text-sm text-white/80 italic"
      >
        <span
          class="block size-2.5 shrink-0 rounded-full shadow-[0_0_0_2px_rgba(0,0,0,0.3)]"
          :class="user.online ? 'bg-[#8eda55]' : 'bg-[#c0174e]'"
          :aria-label="t(user.online ? 'Online' : 'Offline')"
          role="img"
        ></span>
        <span class="truncate">{{ role || t("Member") }}</span>
      </span>
    </span>
  </NuxtLink>
</template>
