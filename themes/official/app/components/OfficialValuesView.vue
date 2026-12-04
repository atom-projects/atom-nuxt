<script setup lang="ts">
import type { Data } from "~/utils/api";

const { t } = useLocale();

const { api, safeUrl } = useApi();

const { avatar } = useSession();

const { hotel } = useOfficialBrand();

type Category = {
  id: number;
  name: string;
  badge?: string;
  values: Data<"RareValue">[];
};

type Value = Data<"RareValue"> & {
  holdings: { user: Data<"PublicUser"> | null; count: number }[];
};

const route = useRoute();

const search = ref(String(route.query.search || ""));

// The list filters live here so category and search changes swap the list in place.
const filters = reactive({
  category: String(route.params.category || route.query.category || ""),
  search: String(route.query.search || ""),
});

const switching = ref(false);

type ValuesData = {
  value: Value | null;
  categories: Category[];
  navigation: Category[];
};

const cache = new Map<string, ValuesData>();

async function fetchList(
  category: string,
  query: string,
  known: Category[] = [],
): Promise<ValuesData> {
  const key = `${category}|${query}`;

  const cached = cache.get(key);

  if (cached) {
    return cached;
  }

  const navigation = known.length
    ? known
    : (await api<Category[]>("/rare-values")).data;

  const params = new URLSearchParams();

  if (query) {
    params.set("search", query);
  }

  if (category) {
    params.set("category", category);
  }

  const categories = params.size
    ? (await api<Category[]>(`/rare-values?${params}`)).data
    : navigation;

  const result = { value: null, categories, navigation };

  cache.set(key, result);

  return result;
}

const { data, error, status } = await useAsyncData(
  computed(() => `rare-values:${route.params.id || "list"}`),
  async (): Promise<ValuesData> => {
    if (route.params.id) {
      return {
        value: (
          await api<Value>(
            `/rare-values/${encodeURIComponent(String(route.params.id))}`,
          )
        ).data,
        categories: [],
        navigation: [],
      };
    }

    return fetchList(filters.category, filters.search);
  },
);

async function show(category: string, query: string) {
  filters.category = category;

  filters.search = query;

  const path = category
    ? `/values/category/${encodeURIComponent(category)}`
    : "/values";

  const url = query ? `${path}?search=${encodeURIComponent(query)}` : path;

  window.history.replaceState(
    { ...window.history.state, current: url },
    "",
    url,
  );

  switching.value = true;

  try {
    data.value = await fetchList(category, query, data.value?.navigation);
  } finally {
    switching.value = false;
  }
}

// Swap categories in place: a route change would remount the whole page.
function choose(category: string, event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
    return;
  }

  event.preventDefault();

  if (category !== filters.category || filters.search) {
    search.value = "";

    void show(category, "");
  }
}

const value = computed(() => data.value?.value);

const activeCategory = computed(() => filters.category);

const categories = computed(() =>
  (data.value?.categories || []).filter(
    (category) => activeCategory.value || category.values.length,
  ),
);

const listKey = computed(() => `${filters.category}|${filters.search}`);

const navLink =
  "block border-b border-[#0e3955] py-2 text-white last:border-b-0 hover:underline";
</script>

<template>
  <AppNotice :error="error?.message" />

  <template v-if="value">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <h1 :class="officialShopHeading">{{ value.name }}</h1>

      <OfficialShopMoreLink to="/values" :label="t('Go back to values')" />
    </div>

    <div
      class="flex flex-col gap-6 min-[959px]:flex-row-reverse min-[959px]:items-start"
    >
      <aside class="min-[959px]:w-[304px] min-[959px]:shrink-0">
        <OfficialShopBox :title="t('Value')">
          <div class="flex flex-col items-center gap-3 pt-3">
            <span
              class="flex size-[120px] items-center justify-center bg-[#0e3955] shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
            >
              <img
                v-if="safeUrl(value.icon)"
                class="max-h-[44px] max-w-[44px] scale-200 object-contain [image-rendering:pixelated]"
                :src="safeUrl(value.icon)"
                :alt="value.name"
              />
            </span>

            <span
              v-if="value.is_limited"
              class="flex items-center gap-1.5 text-sm text-white"
            >
              <img
                class="size-4 [image-rendering:pixelated]"
                src="/assets/images/icons/ltd.png"
                alt=""
              />
              {{ t("Limited edition") }}
            </span>

            <OfficialValuesPrices :item="value" class="justify-center" />
          </div>
        </OfficialShopBox>
      </aside>

      <OfficialShopBox :title="t('Owners')" class="min-w-0 flex-1">
        <p class="m-0 leading-[1.4]">
          {{
            t("Here is a list of all the owned :value`s", {
              value: value.name,
            })
          }}
        </p>

        <ul
          v-if="value.holdings.length"
          class="m-0 mt-3 grid list-none grid-cols-1 gap-x-6 p-0 min-[532px]:grid-cols-2"
        >
          <li
            v-for="(holder, index) in value.holdings"
            :key="holder.user?.id || index"
            class="border-b border-[#0e3955]"
          >
            <NuxtLink
              :to="holder.user ? `/home/${holder.user.username}` : '/values'"
              class="flex items-center gap-3 py-2 text-white"
            >
              <span
                class="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0e3955]"
              >
                <img
                  v-if="holder.user"
                  class="[image-rendering:pixelated]"
                  :src="avatar(holder.user, { headonly: 1 })"
                  :alt="holder.user.username"
                />
              </span>

              <span class="min-w-0 flex-1 truncate">
                {{ holder.user?.username || t("Unknown member") }}
              </span>

              <span
                class="flex shrink-0 items-center gap-1.5 bg-[#ffb900] py-0.5 pr-3 pl-1.5 text-sm leading-[1.4] text-black"
              >
                <img
                  class="h-3.5 w-auto [image-rendering:pixelated]"
                  src="/assets/images/icons/amount.png"
                  alt=""
                />
                {{ holder.count }} {{ t("owned") }}
              </span>
            </NuxtLink>
          </li>
        </ul>

        <p v-else class="m-0 mt-3 leading-[1.4] text-white">
          {{ t("No owners found.") }}
        </p>
      </OfficialShopBox>
    </div>
  </template>

  <template v-else>
    <h1 :class="[officialShopHeading, 'mb-[0.6em]']">
      {{ t("Rare values") }}
    </h1>

    <p class="m-0 mb-6 max-w-[760px] leading-[1.4]">
      {{
        t(
          "Get an overview of all of the rares on :hotel. Check what a rare is worth before you trade it.",
          { hotel },
        )
      }}
    </p>

    <div
      class="grid grid-cols-1 gap-6 min-[959px]:grid-cols-[minmax(0,1fr)_304px] min-[959px]:grid-rows-[auto_auto_1fr]"
    >
      <OfficialShopBox
        :title="t('Search')"
        class="min-[959px]:col-start-2 min-[959px]:row-start-1"
      >
        <form
          class="flex flex-col gap-3"
          @submit.prevent="show('', search.trim())"
        >
          <input
            v-model="search"
            :class="officialInput"
            :aria-label="t('Search for a rare')"
            :placeholder="t('Search for a rare')"
            maxlength="255"
          />

          <button :class="officialButton" :disabled="status === 'pending'">
            {{ t("Search") }}
          </button>
        </form>
      </OfficialShopBox>

      <div
        :key="listKey"
        class="flex animate-[official-swap_220ms_ease-out] flex-col gap-6 transition-opacity duration-150 motion-reduce:animate-none min-[959px]:col-start-1 min-[959px]:row-span-3 min-[959px]:row-start-1"
        :class="{ 'opacity-60': switching }"
      >
        <OfficialShopBox
          v-for="category in categories"
          :key="category.id"
          :title="category.name"
        >
          <p class="m-0 text-sm leading-[1.4]">
            {{ t("All the :category rares", { category: category.name }) }}
          </p>

          <ul v-if="category.values.length" class="m-0 mt-3 list-none p-0">
            <OfficialValuesRow
              v-for="item in category.values"
              :key="item.id"
              :item="item"
            />
          </ul>

          <p v-else class="m-0 pt-3 leading-[1.4] text-white">
            {{ t("No rares are listed in this category yet.") }}
          </p>
        </OfficialShopBox>

        <section
          v-if="!categories.length && status !== 'pending' && !switching"
          class="rounded-[3px] bg-[#103960] p-3 text-center min-[532px]:p-6"
        >
          <p class="m-0 text-xl leading-[1.4] text-white">
            {{
              filters.search
                ? t("No rares match your search.")
                : t("We currently have no rares listed here")
            }}
          </p>

          <p class="m-0 mt-1.5 leading-[1.4]">
            {{
              filters.search
                ? t("Check the spelling or try a shorter name.")
                : t("The hotel team adds values here. Check back soon!")
            }}
          </p>
        </section>
      </div>

      <OfficialShopBox
        :title="t('Rare categories')"
        class="min-[959px]:col-start-2 min-[959px]:row-start-2"
      >
        <nav :aria-label="t('Rare categories')">
          <a
            href="/values"
            :class="[navLink, { underline: !activeCategory }]"
            @click="choose('', $event)"
          >
            {{ t("All values") }}
          </a>

          <a
            v-for="category in data?.navigation || []"
            :key="category.id"
            :href="`/values/category/${category.id}`"
            :class="[
              navLink,
              { underline: activeCategory === String(category.id) },
            ]"
            @click="choose(String(category.id), $event)"
          >
            {{ category.name }}
          </a>
        </nav>
      </OfficialShopBox>
    </div>
  </template>
</template>
