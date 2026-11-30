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
  open: (item: Data<"ShopPackage">) => void;
}>();

const termsOpen = ref(false);

const activeSlug = ref(String(route.params.category || ""));

const shownSlug = ref(activeSlug.value);

const switching = ref(false);

const cache = new Map<string, Data<"Shop">>();

const activeName = computed(
  () =>
    catalog.value.categories.find(
      (category) => category.slug === shownSlug.value,
    )?.name || t("All packages"),
);

async function load(slug = activeSlug.value, fresh = false) {
  let data = fresh ? undefined : cache.get(slug);

  if (!data) {
    const query = slug ? `?category=${encodeURIComponent(slug)}` : "";

    data = (await api<Data<"Shop">>(`/shop${query}`)).data;

    cache.set(slug, data);
  }

  if (slug === activeSlug.value) {
    catalog.value = data;

    shownSlug.value = slug;
  }
}

function reload() {
  cache.clear();

  return run(() => load(activeSlug.value, true));
}

// Swap categories in place: a route change would remount the whole page.
async function choose(slug: string, event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
    return;
  }

  event.preventDefault();

  if (slug === activeSlug.value) {
    return;
  }

  activeSlug.value = slug;

  const path = slug ? `/shop/category/${encodeURIComponent(slug)}` : "/shop";

  window.history.replaceState(
    { ...window.history.state, current: path },
    "",
    path,
  );

  switching.value = true;

  try {
    await run(() => load(slug));
  } finally {
    switching.value = false;
  }
}

onMounted(async () => {
  await run(() => load());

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
          <a
            :href="category.slug ? `/shop/category/${category.slug}` : '/shop'"
            class="flex items-center gap-1.5 border-b border-transparent text-white hover:border-white"
            @click="choose(category.slug, $event)"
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
          </a>
        </li>
      </ul>
    </nav>
  </div>

  <div
    role="note"
    class="mb-6 flex flex-col gap-3 rounded-[3px] border-2 border-solid border-[#ffb900] bg-[#ffb900]/15 p-4 min-[767px]:flex-row min-[767px]:items-center min-[767px]:gap-4"
  >
    <span
      class="font-ubuntu-condensed grid size-9 shrink-0 place-items-center rounded-full bg-[#ffb900] text-2xl leading-none text-black"
      aria-hidden="true"
    >
      !
    </span>

    <div class="min-w-0 flex-1 leading-[1.4]">
      <p class="m-0 font-bold text-white">
        {{ t("Read the shop terms before you buy") }}
      </p>
      <p class="m-0 mt-0.5 text-[#cfe8f5]">
        {{
          t(
            "Purchases support :hotel and give you furni and currency in the hotel as a thank you. They are not refundable.",
            { hotel },
          )
        }}
      </p>
    </div>

    <button
      type="button"
      class="min-h-0 shrink-0 self-start rounded-[5px] border-2 border-solid border-[#ffea00] bg-[#ffb900] px-4 py-2 text-sm leading-[1.2] font-normal text-black uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#fffd70] hover:bg-[#ffd400] hover:brightness-100 active:translate-y-0.5 active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] min-[767px]:self-center"
      @click="termsOpen = true"
    >
      {{ t("Read the terms") }}
    </button>
  </div>

  <OfficialShopTerms v-model="termsOpen" />

  <OfficialShopPurchaseModal ref="purchaseModal" @purchased="reload" />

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
        :key="shownSlug"
        class="grid animate-[official-swap_220ms_ease-out] grid-cols-1 gap-x-6 gap-y-8 transition-opacity duration-150 motion-reduce:animate-none min-[532px]:grid-cols-2 min-[767px]:grid-cols-3 min-[959px]:grid-cols-2 min-[1199px]:grid-cols-3"
        :class="{ 'opacity-60': switching }"
      >
        <OfficialShopTile
          v-for="item in catalog.packages"
          :key="item.id"
          :item="item"
          :busy="busy"
          @purchase="purchaseModal?.open(item)"
        />
      </div>

      <p
        v-if="loaded && !switching && !catalog.packages?.length"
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
