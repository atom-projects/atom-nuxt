<script setup lang="ts">
import type { Data } from "~/utils/api";

defineProps<{ item: Data<"RareValue"> }>();

const { t } = useLocale();

const { safeUrl } = useApi();
</script>

<template>
  <li
    class="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#0e3955] py-3 last:border-b-0"
  >
    <span
      class="flex size-[58px] shrink-0 items-center justify-center rounded-[9px] border-[3px] border-solid border-[#ffdfb5] bg-[#0b4f7c] shadow-[0_3px_rgba(0,0,0,0.3)]"
    >
      <img
        v-if="safeUrl(item.icon)"
        class="max-h-[44px] max-w-[44px] object-contain [image-rendering:pixelated]"
        :src="safeUrl(item.icon)"
        :alt="item.name"
      />
    </span>

    <span class="flex min-w-0 flex-1 basis-[160px] items-center gap-1.5">
      <NuxtLink
        v-if="item.item_id"
        :to="`/values/${item.id}`"
        class="truncate text-white underline-offset-2 hover:underline"
      >
        {{ item.name }}
      </NuxtLink>

      <span v-else class="truncate text-white">{{ item.name }}</span>

      <img
        v-if="item.is_limited"
        class="size-4 shrink-0 [image-rendering:pixelated]"
        src="/assets/images/icons/ltd.png"
        :alt="t('Limited edition')"
        :title="t('Limited edition')"
      />
    </span>

    <OfficialValuesPrices :item="item" />
  </li>
</template>
