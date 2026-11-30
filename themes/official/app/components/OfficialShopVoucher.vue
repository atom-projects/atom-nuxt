<script setup lang="ts">
const { t } = useLocale();

const { api } = useApi();

const { refreshUser } = useSession();

const { busy, error, fields, success, run } = usePage();

const voucher = ref("");

async function redeem() {
  await run(async () => {
    await api("/shop/vouchers", "POST", { code: voucher.value });

    voucher.value = "";

    await refreshUser();
  }, "Your voucher has been redeemed.");
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <AppNotice :error="error" :fields="fields" :success="success" />

    <OfficialShopBox :title="t('Voucher')">
      <p class="m-0 text-sm leading-[1.4]">
        {{ t("Use a voucher for free credit") }}
      </p>

      <form class="mt-3 flex flex-col gap-3" @submit.prevent="redeem">
        <input
          v-model="voucher"
          required
          autocomplete="off"
          :class="officialInput"
          :aria-label="t('Voucher')"
          :placeholder="t('Voucher')"
        />

        <button :class="officialButton" :disabled="busy">
          {{ t("Use voucher") }}
        </button>
      </form>
    </OfficialShopBox>

    <div class="text-right">
      <OfficialShopMoreLink to="/shop/purchases" :label="t('Your purchases')" />
    </div>
  </div>
</template>
