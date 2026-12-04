<script setup lang="ts">
import type { Data } from "~/utils/api";
import { money } from "~/utils/money";

const { t } = useLocale();

const { orderStatus } = useServerLabels();

const { api } = useApi();

const { refreshUser } = useSession();

const { busy, error, fields, run } = usePage();

const route = useRoute();

const props = defineProps<{ orderId: string }>();

const order = ref<Data<"PaypalStatus"> | null>(null);

const paymentHints: Record<string, string> = {
  completed:
    "PayPal has returned you to the hotel. Your balance updates after payment is verified.",
  pending: "Your payment is waiting for confirmation.",
  cancelled:
    "The PayPal checkout was cancelled. You can return to the store whenever you are ready.",
  failed:
    "We could not confirm your payment. Check its status before trying again.",
};

const paymentHint = computed(
  () => paymentHints[String(route.query.payment_status || "")] || "",
);

const status = computed(() => order.value?.status?.toUpperCase() || "");

const orderMessage = computed(() => {
  if (["CANCELLED", "VOIDED"].includes(status.value)) {
    return "This payment was cancelled.";
  }

  if (status.value === "FAILED") {
    return "This payment failed. You can check with PayPal for more details.";
  }

  if (status.value === "REVIEW") {
    return "This payment needs to be reviewed by the hotel team.";
  }

  return "Payment confirmation can take a moment. Refresh to check for an update.";
});

const statusPill = computed(() => {
  if (order.value?.credited_at || status.value === "COMPLETED") {
    return "bg-[#00b14e] text-white";
  }

  if (["CANCELLED", "VOIDED", "FAILED"].includes(status.value)) {
    return "bg-[#b00049] text-white";
  }

  return "bg-[#ffb900] text-[#5c3900]";
});

const amount = computed(() =>
  order.value
    ? money({
        amount_minor: order.value.amount_minor,
        currency: order.value.currency,
      })
    : "",
);

async function load() {
  order.value = (
    await api<Data<"PaypalStatus">>(
      `/shop/paypal/orders/${encodeURIComponent(props.orderId)}`,
    )
  ).data;
}

async function refreshStatus() {
  await load();

  await refreshUser();
}

onMounted(() => run(load));
</script>

<template>
  <AppNotice :error="error" :fields="fields" />

  <div class="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
    <h1 :class="officialShopHeading">{{ t("Payment status") }}</h1>

    <OfficialShopMoreLink to="/shop" :label="t('Back to store')" />
  </div>

  <div class="min-[959px]:flex min-[959px]:items-start">
    <div class="w-full min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6">
      <p
        v-if="paymentHint && !order?.credited_at"
        class="m-0 mb-6 rounded-[3px] bg-[#103960] p-3 leading-[1.4] text-white"
        role="status"
      >
        {{ t(paymentHint) }}
      </p>

      <OfficialShopBox v-if="order" :title="t('Your PayPal payment')">
        <div class="flex flex-col gap-6 pt-3 min-[532px]:flex-row">
          <span
            class="official-sprite block size-[98px] shrink-0 self-center [image-rendering:pixelated] min-[532px]:self-start [--sprite:-1216px_-938px] [--sprite-2x:-99px_-316px]"
            aria-hidden="true"
          ></span>

          <div class="min-w-0 flex-1">
            <dl
              class="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 leading-[1.4] [&>dd]:m-0 [&>dd]:border-b [&>dd]:border-[#0e3955] [&>dd]:py-2 [&>dd]:text-white [&>dt]:border-b [&>dt]:border-[#0e3955] [&>dt]:py-2"
            >
              <dt>{{ t("Order") }}</dt>
              <dd class="break-all">{{ order.id }}</dd>

              <dt>{{ t("Amount") }}</dt>
              <dd>{{ amount }}</dd>

              <dt>{{ t("Status") }}</dt>
              <dd>
                <strong
                  class="inline-block px-3 py-0.5 text-sm leading-[1.4] font-bold"
                  :class="statusPill"
                >
                  {{ orderStatus(order.status) }}
                </strong>
              </dd>
            </dl>

            <p
              v-if="order.credited_at"
              class="m-0 mt-6 rounded-[3px] bg-[#00b14e] p-3 leading-[1.4] text-white"
              role="status"
            >
              {{ t("Your hotel balance has been credited.") }}
            </p>

            <p v-else class="m-0 mt-6 leading-[1.4]">
              {{ t(orderMessage) }}
            </p>

            <button
              type="button"
              :class="[officialButton, 'mt-6 min-[532px]:w-auto']"
              :disabled="busy"
              @click="run(refreshStatus)"
            >
              {{ t("Refresh status") }}
            </button>
          </div>
        </div>
      </OfficialShopBox>

      <p v-else-if="busy" class="m-0 leading-[1.4]">
        {{ t("Loading your payment...") }}
      </p>
    </div>

    <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
      <OfficialShopBox :title="t('Need help?')">
        <p class="m-0 leading-[1.4]">
          {{
            t(
              "PayPal can take a few minutes to confirm a payment. Your shop balance goes up as soon as it does.",
            )
          }}
        </p>

        <p class="m-0 mt-3 leading-[1.4]">
          {{ t("Still waiting after an hour?") }}
          <NuxtLink to="/help-center/tickets/create">
            {{ t("Open a help ticket") }}</NuxtLink
          >
          {{ t("and add your order number.") }}
        </p>
      </OfficialShopBox>
    </div>
  </div>
</template>
