<script setup lang="ts">
import type { Data } from "~/utils/api";

const { t } = useLocale();

const { api } = useApi();

const { error, fields, run } = usePage();

const help = useOfficialHelpTickets();

const route = useRoute();

const id = route.params.id ? encodeURIComponent(String(route.params.id)) : "";

const creating = route.meta.support === "create";

const editing = ref(route.meta.edit === true);

const loaded = ref(false);

const done = ref(false);

const categories = ref<Data<"SupportCategory">[]>([]);

const ticket = ref<Data<"Ticket"> | null>(null);

const openTickets = ref<Data<"Ticket">[]>([]);

const categoryName = computed(
  () =>
    categories.value.find(
      (category) => category.id === ticket.value?.category_id,
    )?.name || "",
);

async function load() {
  const [allCategories, open] = await Promise.all([
    help.categories(),
    help.openTickets(),
  ]);

  categories.value = allCategories;

  openTickets.value = open.filter((item) => String(item.id) !== id);

  if (id) {
    ticket.value = (await api<Data<"Ticket">>(`/support/tickets/${id}`)).data;
  }

  loaded.value = true;
}

async function saved() {
  editing.value = false;

  await run(load);
}

onMounted(async () => {
  await run(load);

  done.value = true;
});
</script>

<template>
  <AppNotice :error="error" :fields="fields" />

  <OfficialHelpColumns>
    <template v-if="loaded && (creating || editing)">
      <h1
        class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ t(ticket ? "Edit your ticket" : "Create a ticket") }}
      </h1>

      <p class="m-0 mb-6 leading-[1.4]">
        {{
          t(
            ticket
              ? "Change the details of your ticket below. Our staff will see the new version."
              : "Tell our staff what happened. The more details you give, the faster we can help you.",
          )
        }}
      </p>

      <OfficialHelpTicketForm
        :categories="categories"
        :ticket="ticket"
        @saved="saved"
        @cancel="editing = false"
      />
    </template>

    <OfficialHelpTicketConversation
      v-else-if="ticket"
      :ticket="ticket"
      :category-name="categoryName"
      @changed="run(load)"
    />

    <p v-else-if="!done" class="m-0 leading-[1.4]">{{ t("Loading...") }}</p>

    <template v-else-if="id">
      <h1
        class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ t("Ticket not found") }}
      </h1>

      <p class="m-0 leading-[1.4]">
        {{ t("This ticket does not exist or you cannot open it.") }}
        <NuxtLink to="/help-center/tickets/all" class="text-white">
          {{ t("Back to your tickets") }}
        </NuxtLink>
      </p>
    </template>

    <template #aside>
      <OfficialHelpAside
        v-if="creating || editing"
        :title="t('Before you send')"
      >
        <ul class="m-0 list-disc pl-[26px] leading-[1.4]">
          <li>{{ t("Pick the topic that fits your question best.") }}</li>
          <li>
            {{ t("Add usernames, room names and the time it happened.") }}
          </li>
          <li>{{ t("Add screenshots if you have them.") }}</li>
          <li>
            {{ t("Never share your password. Staff will never ask for it.") }}
          </li>
        </ul>
      </OfficialHelpAside>

      <OfficialHelpOpenTickets :tickets="openTickets" :loading="!done" />
    </template>
  </OfficialHelpColumns>
</template>
