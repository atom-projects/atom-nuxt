<script setup lang="ts">
import type { Data } from "~/utils/api";
import { money } from "~/utils/money";

const props = defineProps<{ item: Data<"ShopPackage">; busy: boolean }>();

const emit = defineEmits<{ purchase: [gift: boolean] }>();

const { t } = useLocale();

const { safeUrl } = useApi();

const image = computed(() => safeUrl(props.item.image));
</script>

<template>
  <article
    class="relative flex flex-col rounded-[15px] border-4 border-solid border-[#ffdfb5] bg-[#0d6395] shadow-[0_5px_rgba(0,0,0,0.3)]"
  >
    <div
      class="relative flex h-[132px] items-center justify-center rounded-t-[11px] bg-[#0b4f7c]"
    >
      <img
        v-if="image"
        class="max-h-[98px] max-w-[80%] object-contain [image-rendering:pixelated]"
        :src="image"
        :alt="item.name"
      />

      <span
        v-else
        class="habbo-sprite block size-[98px] [image-rendering:pixelated]"
        :class="officialShopCoinPile(item.price.amount_minor)"
        aria-hidden="true"
      ></span>

      <span
        v-if="item.stock !== null"
        class="absolute top-2 left-2 rounded-full bg-[#ffb900] px-2 py-0.5 text-xs leading-[1.4] text-[#5c3900]"
      >
        {{ t(":stock remaining", { stock: item.stock }) }}
      </span>

      <strong
        class="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-solid border-[#0d6395] bg-[#ffdfb5] px-4 py-1 text-base leading-[1.2] font-bold whitespace-nowrap text-[#0b4f7c]"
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
        class="m-0 mt-3 text-sm leading-[1.4] text-[#ffdfb5]"
      >
        {{ t("Includes:") }}
      </p>

      <ul
        class="m-0 list-none p-0 text-sm leading-[1.4] text-white [&>li]:relative [&>li]:pl-3.5 [&>li]:before:absolute [&>li]:before:top-[0.55em] [&>li]:before:left-0 [&>li]:before:size-1.5 [&>li]:before:rounded-full [&>li]:before:bg-[#ffdfb5] [&>li]:before:content-['']"
      >
        <li v-for="product in item.items" :key="product.id">
          {{ product.quantity }}x {{ product.name }}
        </li>
      </ul>

      <p
        v-if="item.limit_per_user"
        class="m-0 mt-2 text-xs leading-[1.4] text-[#ffdfb5]"
      >
        {{ t("Limit: :limit per user", { limit: item.limit_per_user }) }}
      </p>

      <div class="mt-auto flex gap-2 pt-4">
        <button
          v-if="item.is_giftable"
          type="button"
          class="flex min-h-0 shrink-0 items-center justify-center rounded-[5px] border-2 border-solid border-[#2a9cde] bg-[#0f7dbc] px-3 text-white shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#53bdf9] hover:bg-[#2a9cde] hover:brightness-100 active:translate-y-0.5 active:bg-[#084d74] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:cursor-not-allowed disabled:opacity-40"
          :disabled="busy || !item.available"
          :aria-label="t('Gift :package', { package: item.name })"
          :title="t('Gift :package', { package: item.name })"
          @click="emit('purchase', true)"
        >
          <svg
            class="size-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 8v13m-9-9h18M5 12v9h14v-9M3 8h18v4H3zM12 8H8a3 3 0 1 1 3-3l1 3Zm0 0h4a3 3 0 1 0-3-3l-1 3Z"
            />
          </svg>
        </button>

        <button
          type="button"
          :class="officialShopGreenButton"
          :disabled="busy || !item.available"
          @click="emit('purchase', false)"
        >
          {{ item.available ? t("Buy") : t("Unavailable") }}
        </button>
      </div>
    </div>
  </article>
</template>
