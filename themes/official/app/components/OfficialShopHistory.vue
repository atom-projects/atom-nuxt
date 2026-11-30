<script setup lang="ts">
import type { Data } from "~/utils/api";
import { displayDate } from "~/utils/date";

const { t } = useLocale();

const { api } = useApi();

const { session } = useSession();

const { busy, error, fields, run } = usePage();

const purchases = ref<Data<"Purchase">[]>([]);

const loaded = ref(false);

const page = ref(1);

const lastPage = ref(1);

async function load(nextPage = 1) {
  const result = await api<Data<"Purchase">[]>(
    `/shop/purchases?page=${nextPage}`,
  );

  purchases.value = result.data;

  page.value = result.meta?.current_page || nextPage;

  lastPage.value = result.meta?.last_page || 1;

  loaded.value = true;
}

onMounted(() => run(load));

const cell =
  "border-b border-[#0e3955] px-0 py-2 align-top leading-[1.4] max-[531px]:flex max-[531px]:justify-between max-[531px]:gap-3 max-[531px]:border-0 max-[531px]:py-0.5 max-[531px]:before:text-[#7ecaee] max-[531px]:before:content-[attr(data-label)] min-[532px]:px-3 min-[532px]:first:pl-0";
</script>

<template>
  <AppNotice :error="error" :fields="fields" />

  <div class="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
    <h1 :class="officialShopHeading">{{ t("Purchase history") }}</h1>

    <OfficialShopMoreLink to="/shop" :label="t('Back to store')" />
  </div>

  <div class="min-[959px]:flex min-[959px]:items-start">
    <section
      class="w-full min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6"
      :aria-busy="busy"
    >
      <h2
        class="font-ubuntu-condensed m-0 mb-3 text-2xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ t("Your purchases") }}
      </h2>

      <table
        v-if="purchases.length"
        class="w-full border-collapse text-base text-white"
      >
        <thead class="max-[531px]:hidden">
          <tr>
            <th
              v-for="label in ['Package', 'Recipient', 'Date']"
              :key="label"
              class="border-b-2 border-[#0e3955] px-3 py-2 text-left text-sm leading-[1.4] font-normal text-[#7ecaee] first:pl-0"
            >
              {{ t(label) }}
            </th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="item in purchases"
            :key="item.id"
            class="max-[531px]:block max-[531px]:border-b max-[531px]:border-[#0e3955] max-[531px]:py-2"
          >
            <td :class="cell" :data-label="t('Package')">
              {{ item.package_name }}
            </td>

            <td :class="cell" :data-label="t('Recipient')">
              {{ item.recipient_username || session.user?.username }}
            </td>

            <td :class="[cell, 'whitespace-nowrap']" :data-label="t('Date')">
              {{ displayDate(item.created_at, true) }}
            </td>
          </tr>
        </tbody>
      </table>

      <div
        v-if="loaded && !busy && !purchases.length"
        class="flex flex-col items-center gap-3 rounded-[3px] bg-[#103960] px-3 py-6 text-center min-[532px]:flex-row min-[532px]:px-6 min-[532px]:text-left"
      >
        <span
          class="official-sprite block size-[98px] shrink-0 [image-rendering:pixelated] [--sprite:-1216px_-738px] [--sprite-2x:-410px_-198px]"
          aria-hidden="true"
        ></span>

        <div>
          <p class="m-0 text-xl leading-[1.4] text-white">
            {{ t("You haven't made any purchases yet.") }}
          </p>

          <p class="m-0 mt-1.5 leading-[1.4]">
            {{ t("Packages you buy or gift show up here.") }}
            <NuxtLink to="/shop" class="text-white">
              {{ t("Visit the shop") }}</NuxtLink>.
          </p>
        </div>
      </div>

      <div
        v-if="lastPage > 1"
        class="mt-6 flex items-center justify-center gap-4 text-white"
      >
        <button
          type="button"
          :class="officialShopSmallButton"
          :disabled="busy || page === 1"
          @click="run(() => load(page - 1))"
        >
          {{ t("Previous") }}
        </button>

        <span>{{ page }} / {{ lastPage }}</span>

        <button
          type="button"
          :class="officialShopSmallButton"
          :disabled="busy || page === lastPage"
          @click="run(() => load(page + 1))"
        >
          {{ t("Next") }}
        </button>
      </div>
    </section>

    <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
      <OfficialShopBox :title="t('About purchases')">
        <p class="m-0 leading-[1.4]">
          {{
            t(
              "Your items are delivered in the hotel. Open the hotel to start using them.",
            )
          }}
        </p>

        <p class="m-0 mt-3 leading-[1.4]">
          {{
            t(
              "When you gift a package, the player you named gets the items. Their name shows here as the recipient.",
            )
          }}
        </p>
      </OfficialShopBox>
    </div>
  </div>
</template>
