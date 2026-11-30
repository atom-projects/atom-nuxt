<script setup lang="ts">
import type { Data } from "~/utils/api";

const props = defineProps<{ item: Data<"RareValue"> }>();

const { t } = useLocale();

const currency = computed(() => {
  const type = props.item.currency_type;

  if (type === 0) {
    return { name: t("Duckets"), icon: "duckets" };
  }

  if (type === 5) {
    return { name: t("Diamonds"), icon: "diamonds" };
  }

  return { name: t("Other"), icon: "" };
});
</script>

<template>
  <span class="flex flex-wrap items-center gap-2 text-sm leading-[1.4]">
    <span
      class="flex items-center gap-1.5 rounded-full bg-[#ffb900] py-0.5 pr-3 pl-1.5 text-[#5c3900]"
    >
      <img
        class="size-4 object-contain [image-rendering:pixelated]"
        src="/assets/images/icons/currency/credits.png"
        alt=""
      />
      {{ item.credit_value || 0 }} {{ t("credits") }}
    </span>

    <span
      class="flex items-center gap-1.5 rounded-full bg-[#0e3955] py-0.5 pr-3 text-white"
      :class="currency.icon ? 'pl-1.5' : 'pl-3'"
    >
      <img
        v-if="currency.icon"
        class="size-4 object-contain [image-rendering:pixelated]"
        :src="`/assets/images/icons/currency/${currency.icon}.png`"
        alt=""
      />
      {{ item.currency_value || 0 }} {{ currency.name }}
    </span>
  </span>
</template>
