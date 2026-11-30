<script setup lang="ts">
import type { Data } from "~/utils/api";
import { money } from "~/utils/money";

const { t } = useLocale();

const { api, safeUrl } = useApi();

const { refreshUser } = useSession();

const { busy, error, fields, success, run } = usePage();

const emit = defineEmits<{ purchased: [] }>();

const { keyFor } = usePurchaseAttempt();

const selected = ref<Data<"ShopPackage"> | null>(null);

const receiver = ref("");

const termsAccepted = ref(false);

const gifting = ref(false);

const visible = ref(false);

const recipients = ref<{ username: string; look: string }[]>([]);

const fieldMessages = computed(() =>
  [...new Set(Object.values(fields.value).flat())].filter(
    (message) => message && message !== error.value,
  ),
);

watch(receiver, (query, _, cleanup) => {
  let active = true;

  const timer = setTimeout(async () => {
    if (query.length < 2) {
      recipients.value = [];

      return;
    }

    try {
      const result = await api<{ username: string; look: string }[]>(
        `/users?q=${encodeURIComponent(query)}`,
      );

      if (active) {
        recipients.value = result.data;
      }
    } catch {
      if (active) {
        recipients.value = [];
      }
    }
  }, 250);

  cleanup(() => {
    active = false;

    clearTimeout(timer);
  });
});

function open(item: Data<"ShopPackage">, gift = false) {
  gifting.value = gift;

  selected.value = item;

  receiver.value = "";

  termsAccepted.value = false;

  error.value = "";

  fields.value = {};

  visible.value = true;
}

function close() {
  visible.value = false;

  selected.value = null;
}

async function purchase() {
  if (!selected.value) {
    return;
  }

  await run(async () => {
    const payload = {
      receiver:
        selected.value?.is_giftable && receiver.value ? receiver.value : null,
    };

    const attempt = keyFor(`package:${selected.value?.id}`, payload);

    await api(
      `/shop/packages/${selected.value?.id}/purchases`,
      "POST",
      payload,
      { "Idempotency-Key": attempt.key },
    );

    sessionStorage.removeItem(attempt.storage);

    close();

    receiver.value = "";

    await refreshUser();

    emit("purchased");
  }, "Purchase complete. Your items will be delivered in the hotel.");
}

defineExpose({ open });
</script>

<template>
  <AppNotice :success="success" />

  <OfficialModal
    v-if="selected"
    v-model="visible"
    :title="
      gifting
        ? t('Gift :package', { package: selected.name })
        : t('Purchase :package', { package: selected.name })
    "
  >
    <div class="px-3 leading-[1.4]">
      <div class="flex items-center gap-4">
        <div
          class="flex size-[106px] shrink-0 items-center justify-center rounded-[11px] border-4 border-solid border-[#ffdfb5] bg-[#0b4f7c]"
        >
          <img
            v-if="safeUrl(selected.image)"
            class="max-h-[90px] max-w-[90px] object-contain [image-rendering:pixelated]"
            :src="safeUrl(selected.image)"
            alt=""
          />

          <span
            v-else
            class="habbo-sprite block size-[98px] [image-rendering:pixelated]"
            :class="officialShopCoinPile(selected.price.amount_minor)"
            aria-hidden="true"
          ></span>
        </div>

        <div class="min-w-0">
          <p class="m-0 text-sm leading-[1.4]">{{ t("Total:") }}</p>

          <p
            class="font-ubuntu-condensed m-0 text-3xl leading-[1.2] text-white [text-shadow:0_1px_rgba(0,0,0,0.3)]"
          >
            {{ money(selected.price) }}
          </p>

          <ul class="m-0 mt-1.5 list-none p-0 text-sm leading-[1.4] text-white">
            <li v-for="product in selected.items" :key="product.id">
              {{ product.quantity }}x {{ product.name }}
            </li>
          </ul>
        </div>
      </div>

      <form class="mt-6 flex flex-col gap-4" @submit.prevent="purchase">
        <p v-if="error" :class="officialShopError" role="alert">
          {{ error }}
          <span
            v-for="message in fieldMessages"
            :key="message"
            class="mt-1 block"
          >
            {{ message }}
          </span>
        </p>

        <div v-if="selected.is_giftable" class="rounded-[3px] bg-[#103960] p-3">
          <label
            for="official-shop-receiver"
            class="m-0 block text-base leading-[1.4] font-normal text-white"
          >
            {{ t("Gift recipient (optional)") }}
          </label>

          <input
            id="official-shop-receiver"
            v-model="receiver"
            list="official-shop-recipients"
            autocomplete="off"
            :class="[officialInput, 'mt-3']"
            :required="gifting"
            :placeholder="t('Leave empty to buy for yourself')"
          />

          <datalist id="official-shop-recipients">
            <option
              v-for="recipient in recipients"
              :key="recipient.username"
              :value="recipient.username"
            />
          </datalist>
        </div>

        <label
          class="relative m-0 block gap-0 pr-[3px] pl-[27px] text-base leading-[1.4] font-normal text-[#7ecaee]"
        >
          <input
            v-model="termsAccepted"
            type="checkbox"
            class="absolute top-0 left-[3px] m-0 h-[1.4em] w-[13px] appearance-auto accent-auto"
            required
          />
          {{ t("I have read and accept the shop terms.") }}
        </label>

        <button :class="officialShopGreenButton" :disabled="busy">
          {{ t("Confirm purchase") }}
        </button>

        <button
          type="button"
          class="mx-auto mb-3 min-h-0 rounded-none border-0 bg-transparent p-0 text-base font-normal text-white hover:brightness-100"
          @click="close"
        >
          {{ t("Cancel") }}
        </button>
      </form>
    </div>
  </OfficialModal>
</template>
