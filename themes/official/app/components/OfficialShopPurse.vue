<script setup lang="ts">
import type { Data } from "~/utils/api";
import { money } from "~/utils/money";

const { t, locale } = useLocale();

const { api, safeUrl } = useApi();

const { session } = useSession();

const { busy, error, fields, run } = usePage();

const { keyFor } = usePurchaseAttempt();

const amount = ref(5);

const paypalConfigured = computed(
  () =>
    (
      session.bootstrap as Data<"Bootstrap"> & {
        payments?: { paypal_configured?: boolean };
      }
    ).payments?.paypal_configured !== false,
);

const hotelBalances = computed(() => {
  const balances = session.user?.balances;

  return [
    { name: "Credits", icon: "credits", value: balances?.credits },
    { name: "Duckets", icon: "duckets", value: balances?.duckets },
    { name: "Diamonds", icon: "diamonds", value: balances?.diamonds },
  ];
});

async function topup() {
  await run(async () => {
    const payload = { amount: Number(amount.value) };

    const attempt = keyFor("paypal", payload);

    const result = await api<Data<"PaypalOrder">>(
      "/shop/paypal/orders",
      "POST",
      payload,
      {
        "Idempotency-Key": attempt.key,
      },
    );

    const url = safeUrl(result.data.approval_url);

    if (!url) {
      throw new Error(
        "PayPal did not return a valid approval link. Please try again.",
      );
    }

    sessionStorage.removeItem(attempt.storage);

    window.location.assign(url);
  });
}
</script>

<template>
  <OfficialShopBox :title="t('Your purse')">
    <AppNotice :error="error" :fields="fields" />

    <p class="m-0 text-sm leading-[1.4]">{{ t("Shop balance") }}</p>

    <p
      class="font-ubuntu-condensed m-0 text-4xl leading-[1.2] text-white [text-shadow:0_1px_rgba(0,0,0,0.3)]"
    >
      {{ money(session.user?.website_balance) }}
    </p>

    <ul
      class="m-0 mt-3 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-sm leading-[1.4] text-white"
      :aria-label="t('Hotel balances')"
    >
      <li
        v-for="balance in hotelBalances"
        :key="balance.name"
        class="flex items-center gap-1.5"
      >
        <img
          class="h-4 w-auto [image-rendering:pixelated]"
          :src="`/assets/images/icons/currency/${balance.icon}.png`"
          :alt="t(balance.name)"
          :title="t(balance.name)"
        />
        {{ (balance.value ?? 0).toLocaleString(locale) }}
      </li>
    </ul>

    <div
      class="-mx-3 mt-6 border-t-2 border-[#0e3955] px-3 pt-3 min-[532px]:-mx-6 min-[532px]:px-6"
    >
      <h3
        class="font-ubuntu-condensed m-0 text-xl leading-[1.2] font-normal text-white uppercase"
      >
        {{ t("Top up account") }}
      </h3>

      <p class="m-0 mt-1.5 text-sm leading-[1.4]">
        {{ t("Donate to :hotel", { hotel: session.bootstrap.hotel_name }) }}
      </p>

      <form
        v-if="paypalConfigured"
        class="mt-3 flex flex-col gap-3"
        @submit.prevent="topup"
      >
        <input
          v-model.number="amount"
          type="number"
          min="1"
          max="250"
          required
          :class="officialInput"
          :aria-label="t('amount')"
          :placeholder="t('amount')"
        />

        <button :class="officialButton" :disabled="busy">
          {{ t("Donate") }}
        </button>
      </form>

      <p v-else class="m-0 mt-3 text-sm leading-[1.4] text-[#ffdfb5]">
        {{ t("Please setup the paypal credentials to allow for top ups") }}
      </p>
    </div>
  </OfficialShopBox>
</template>
