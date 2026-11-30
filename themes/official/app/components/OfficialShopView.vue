<script setup lang="ts">
const route = useRoute();

const history = computed(() => route.meta.history === true);

const orderId = computed(() =>
  String(route.params.order || route.query.order || route.query.token || ""),
);
</script>

<template>
  <OfficialShopPaymentStatus
    v-if="orderId"
    :key="orderId"
    :order-id="orderId"
  />

  <OfficialShopHistory v-else-if="history" />

  <OfficialShopCatalog v-else :key="String(route.params.category || '')" />
</template>
