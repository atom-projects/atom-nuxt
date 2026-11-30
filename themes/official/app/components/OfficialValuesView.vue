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

const { data, error, status } = await useAsyncData(
  computed(() => `rare-values:${route.fullPath}`),
  async () => {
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

    const navigation = (await api<Category[]>("/rare-values")).data;

    const params = new URLSearchParams();

    if (route.query.search) {
      params.set("search", String(route.query.search));
    }

    if (route.params.category || route.query.category) {
      params.set(
        "category",
        String(route.params.category || route.query.category),
      );
    }

    const categories = params.size
      ? (await api<Category[]>(`/rare-values?${params}`)).data
      : navigation;

    return { value: null, categories, navigation };
  },
);

const value = computed(() => data.value?.value);

const activeCategory = computed(() =>
  String(route.params.category || route.query.category || ""),
);

const categories = computed(() =>
  (data.value?.categories || []).filter(
    (category) => activeCategory.value || category.values.length,
  ),
);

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
              class="flex size-[120px] items-center justify-center rounded-[15px] border-4 border-solid border-[#ffdfb5] bg-[#0b4f7c] shadow-[0_5px_rgba(0,0,0,0.3)]"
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
                class="flex shrink-0 items-center gap-1.5 rounded-full bg-[#ffb900] py-0.5 pr-3 pl-1.5 text-sm leading-[1.4] text-[#5c3900]"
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
          @submit.prevent="
            navigateTo({ path: '/values', query: search ? { search } : {} })
          "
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
        class="flex flex-col gap-6 min-[959px]:col-start-1 min-[959px]:row-span-3 min-[959px]:row-start-1"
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
          v-if="!categories.length && status !== 'pending'"
          class="rounded-[3px] bg-[#103960] p-3 text-center min-[532px]:p-6"
        >
          <p class="m-0 text-xl leading-[1.4] text-white">
            {{
              route.query.search
                ? t("No rares match your search.")
                : t("We currently have no rares listed here")
            }}
          </p>

          <p class="m-0 mt-1.5 leading-[1.4]">
            {{
              route.query.search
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
          <NuxtLink
            to="/values"
            :class="[navLink, { underline: !activeCategory }]"
          >
            {{ t("All values") }}
          </NuxtLink>

          <NuxtLink
            v-for="category in data?.navigation || []"
            :key="category.id"
            :to="`/values/category/${category.id}`"
            :class="[
              navLink,
              { underline: activeCategory === String(category.id) },
            ]"
          >
            {{ category.name }}
          </NuxtLink>
        </nav>
      </OfficialShopBox>
    </div>
  </template>
</template>
