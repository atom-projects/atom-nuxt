<script setup lang="ts">
import type { Data } from "~/utils/api";
import { money } from "~/utils/money";

const props = defineProps<{ item: Data<"ShopPackage">; busy: boolean }>();

const emit = defineEmits<{ purchase: [] }>();

const { t } = useLocale();

const { safeUrl } = useApi();

const image = computed(() => safeUrl(props.item.image));
</script>

<template>
  <article
    class="relative flex flex-col border-2 border-solid border-[#2685bc] bg-[#0b6395] shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
  >
    <div
      class="relative flex h-[132px] items-center justify-center bg-[#0e3955]"
    >
      <img
        v-if="image"
        class="max-h-[98px] max-w-[80%] object-contain [image-rendering:pixelated]"
        :src="image"
        :alt="item.name"
      />

      <span
        v-else
        class="official-sprite block size-[98px] [image-rendering:pixelated]"
        :class="officialShopCoinPile(item.price.amount_minor)"
        aria-hidden="true"
      ></span>

      <span
        v-if="item.stock !== null"
        class="absolute top-2 left-2 flex h-6 items-center bg-[#ffb900] px-2 text-xs leading-none text-black"
      >
        {{ t(":stock remaining", { stock: item.stock }) }}
      </span>

      <strong
        class="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 border-2 border-solid border-[#ffea00] bg-[#ffb900] px-3 py-1 text-base leading-[1.2] font-bold whitespace-nowrap text-black shadow-[0_2px_0_rgba(0,0,0,0.3)]"
      >
        {{ money(item.price) }}
      </strong>
    </div>

    <div class="flex flex-1 flex-col px-3 pt-6 pb-3">
      <h3
        class="font-ubuntu-condensed m-0 text-xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ item.name }}
      </h3>

      <p v-if="item.description" class="m-0 mt-1.5 text-sm leading-[1.4]">
        {{ item.description }}
      </p>

      <p
        v-if="item.items.length"
        class="m-0 mt-3 text-sm leading-[1.4] text-white"
      >
        {{ t("Includes:") }}
      </p>

      <ul
        class="m-0 mt-1 list-none p-0 pl-2 text-sm leading-[1.4] text-white [&>li]:relative [&>li]:pl-4 [&>li]:before:absolute [&>li]:before:top-[0.55em] [&>li]:before:left-0 [&>li]:before:size-1.5 [&>li]:before:bg-[#7ecaee] [&>li]:before:content-['']"
      >
        <li v-for="product in item.items" :key="product.id">
          {{ product.quantity }}x {{ product.name }}
        </li>
      </ul>

      <p
        v-if="item.limit_per_user"
        class="m-0 mt-2 text-xs leading-[1.4] text-[#7ecaee]"
      >
        {{ t("Limit: :limit per user", { limit: item.limit_per_user }) }}
      </p>

      <div class="mt-auto flex pt-4">
        <button
          type="button"
          :class="officialShopGreenButton"
          :disabled="busy || !item.available"
          @click="emit('purchase')"
        >
          {{ item.available ? t("Buy") : t("Unavailable") }}
        </button>
      </div>
    </div>
  </article>
</template>
