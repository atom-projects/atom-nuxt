<script setup lang="ts">
import type { Data } from "~/utils/api";

defineProps<{ tickets: Data<"Ticket">[]; loading?: boolean }>();

const { t } = useLocale();

const { session } = useSession();
</script>

<template>
  <OfficialHelpAside :title="t('Open tickets')">
    <p v-if="loading" class="m-0 leading-[1.4]">{{ t("Loading...") }}</p>

    <p v-else-if="!tickets.length" class="m-0 leading-[1.4]">
      {{ t("You have no open tickets. Need a hand? Our staff are here.") }}
    </p>

    <ul v-else class="m-0 list-none p-0">
      <li
        v-for="item in tickets"
        :key="item.id"
        class="border-b border-[#0e3955] py-1.5 first:pt-0 last:border-b-0"
      >
        <NuxtLink
          :to="`/help-center/tickets/${item.id}`"
          class="block truncate text-white hover:text-white hover:underline"
        >
          {{ item.title }}
        </NuxtLink>
      </li>
    </ul>

    <NuxtLink
      to="/help-center/tickets/create"
      :class="officialHelpButtons.green"
      class="w-full"
    >
      {{ t("Create a ticket") }}
    </NuxtLink>

    <NuxtLink
      to="/help-center/tickets/all"
      class="text-center text-white hover:text-white hover:underline"
    >
      {{
        t(
          session.user?.can_manage_tickets
            ? "All support tickets"
            : "See all your tickets",
        )
      }}
    </NuxtLink>
  </OfficialHelpAside>
</template>
