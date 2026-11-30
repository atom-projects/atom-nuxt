<script setup lang="ts">
import type { Data } from "~/utils/api";

const { t } = useLocale();

const { api, safeUrl } = useApi();

const { busy, error, fields, run } = usePage();

const { hotel } = useOfficialBrand();

const route = useRoute();

const catalog = ref<Data<"Shop">>({ categories: [], packages: [] });

const loaded = ref(false);

const purchaseModal = ref<{
  open: (item: Data<"ShopPackage">, gift?: boolean) => void;
}>();

const termsOpen = ref(false);

const activeSlug = computed(() => String(route.params.category || ""));

const activeName = computed(
  () =>
    catalog.value.categories.find(
      (category) => category.slug === activeSlug.value,
    )?.name || t("All packages"),
);

async function load() {
  const category = route.params.category;

  const query = category
    ? `?category=${encodeURIComponent(String(category))}`
    : "";

  catalog.value = (await api<Data<"Shop">>(`/shop${query}`)).data;
}

onMounted(async () => {
  await run(load);

  loaded.value = true;
});
</script>

<template>
  <AppNotice :error="error" :fields="fields" />

  <div
    class="mb-6 flex flex-col gap-3 min-[959px]:flex-row min-[959px]:items-end min-[959px]:justify-between min-[959px]:gap-6"
  >
    <h1 :class="officialShopHeading">{{ t("Shop") }}</h1>

    <nav :aria-label="t('Store categories')">
      <ul
        class="m-0 flex list-none flex-wrap gap-y-1.5 p-0 text-sm leading-[1.4] min-[959px]:justify-end"
      >
        <li
          v-for="category in [
            { id: 0, slug: '', name: t('All'), icon: null },
            ...catalog.categories,
          ]"
          :key="category.id"
          class="flex items-center [&:not(:last-child)]:after:mx-3 [&:not(:last-child)]:after:inline-block [&:not(:last-child)]:after:h-[1em] [&:not(:last-child)]:after:w-0.5 [&:not(:last-child)]:after:bg-white [&:not(:last-child)]:after:content-['']"
        >
          <NuxtLink
            :to="category.slug ? `/shop/category/${category.slug}` : '/shop'"
            class="flex items-center gap-1.5 border-b border-transparent text-white hover:border-white"
            :class="{ 'border-white': category.slug === activeSlug }"
            :aria-current="category.slug === activeSlug ? 'page' : undefined"
          >
            <img
              v-if="category.icon"
              class="max-h-[18px] max-w-[18px] object-contain [image-rendering:pixelated]"
              :src="safeUrl(category.icon)"
              alt=""
            />
            {{ category.name }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </div>

  <p class="m-0 mb-6 max-w-[760px] leading-[1.4]">
    {{
      t(
        "Support :hotel and get furni, currency and more in the hotel as a thank you. Please read the",
        { hotel },
      )
    }}
    <button
      type="button"
      class="inline min-h-0 rounded-none border-0 bg-transparent p-0 text-base leading-[1.4] font-normal text-white hover:brightness-100"
      @click="termsOpen = true"
    >
      {{ t("shop terms and conditions") }}
    </button>
    {{ t("before you buy.") }}
  </p>

  <OfficialShopTerms v-model="termsOpen" />

  <OfficialShopPurchaseModal ref="purchaseModal" @purchased="run(load)" />

  <div
    class="grid grid-cols-1 gap-6 min-[959px]:grid-cols-[minmax(0,1fr)_304px] min-[959px]:grid-rows-[auto_auto_1fr]"
  >
    <OfficialShopPurse
      class="min-[959px]:col-start-2 min-[959px]:row-start-1"
    />

    <section
      class="rounded-[3px] bg-[#103960] p-3 min-[532px]:p-6 min-[959px]:col-start-1 min-[959px]:row-span-3 min-[959px]:row-start-1"
      :aria-busy="busy"
    >
      <h2
        class="font-ubuntu-condensed m-0 mb-6 text-2xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ activeName }}
      </h2>

      <div
        class="grid grid-cols-1 gap-x-6 gap-y-8 min-[532px]:grid-cols-2 min-[767px]:grid-cols-3 min-[959px]:grid-cols-2 min-[1199px]:grid-cols-3"
      >
        <OfficialShopTile
          v-for="item in catalog.packages"
          :key="item.id"
          :item="item"
          :busy="busy"
          @purchase="purchaseModal?.open(item, $event)"
        />
      </div>

      <p
        v-if="loaded && !busy && !catalog.packages?.length"
        class="m-0 py-6 text-center leading-[1.4]"
      >
        {{ t("There are no packages in this category yet.") }}
      </p>
    </section>

    <OfficialShopVoucher
      class="min-[959px]:col-start-2 min-[959px]:row-start-2"
    />
  </div>
</template>
