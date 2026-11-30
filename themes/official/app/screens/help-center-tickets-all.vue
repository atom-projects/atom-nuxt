<script setup lang="ts">
import type { Data } from "~/utils/api";
import { displayDate } from "~/utils/date";

definePageMeta({ auth: true, support: "index", all: true });

const { t } = useLocale();

const { api } = useApi();

const { session, avatar } = useSession();

const { busy, error, fields, run } = usePage();

const help = useOfficialHelpTickets();

// Members cannot list every ticket, so they see their own tickets here.
const staff = computed(() => !!session.user?.can_manage_tickets);

const categories = ref<Data<"SupportCategory">[]>([]);

const tickets = ref<Data<"Ticket">[]>([]);

const page = ref(1);

const lastPage = ref(1);

const loaded = ref(false);

const categoryName = (id: number) =>
  categories.value.find((category) => category.id === id)?.name || "";

async function load(nextPage = 1) {
  const [allCategories, result] = await Promise.all([
    help.categories(),
    api<Data<"Ticket">[]>(
      `/support/tickets?page=${nextPage}${staff.value ? "&all=1" : ""}`,
    ),
  ]);

  categories.value = allCategories;

  tickets.value = result.data;

  page.value = result.meta?.current_page || nextPage;

  lastPage.value = result.meta?.last_page || 1;
}

async function remove(ticketId: number) {
  if (!window.confirm(t("Delete this support ticket and its replies?"))) {
    return;
  }

  await run(async () => {
    await api(`/support/tickets/${ticketId}`, "DELETE");

    await load(page.value);
  });
}

useSeoMeta({ title: () => t("Help center") });

onMounted(async () => {
  await run(load);

  loaded.value = true;
});
</script>

<template>
  <AppNotice :error="error" :fields="fields" />

  <OfficialHelpColumns>
    <h1
      class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
    >
      {{ t(staff ? "All tickets" : "My tickets") }}
    </h1>

    <p v-if="!loaded" class="m-0 leading-[1.4]">{{ t("Loading...") }}</p>

    <div
      v-else-if="!tickets.length"
      class="flex flex-col items-center justify-center gap-4 py-10 text-center min-[532px]:flex-row min-[532px]:text-left"
    >
      <div>
        <p class="m-0 text-lg leading-[1.4]">
          {{ t("No support tickets at the moment.") }}
        </p>

        <p class="m-0 mt-1 leading-[1.4]">
          {{ t("Something wrong? Our staff are happy to help.") }}
        </p>

        <NuxtLink
          to="/help-center/tickets/create"
          :class="officialHelpButtons.green"
          class="mt-4"
        >
          {{ t("Create a ticket") }}
        </NuxtLink>
      </div>

      <img
        :src="
          avatar(session.user, {
            action: 'wav',
            direction: 4,
            head_direction: 4,
          })
        "
        alt=""
        class="order-first h-[110px] w-16 shrink-0 object-none [image-rendering:pixelated] min-[532px]:order-last"
      />
    </div>

    <template v-else>
      <ul class="m-0 list-none border-t border-[#0e3955] p-0">
        <li
          v-for="item in tickets"
          :key="item.id"
          class="flex items-center gap-3 border-b border-[#0e3955] py-3"
        >
          <img
            v-if="staff"
            :src="avatar(item.author, { headonly: 1 })"
            alt=""
            class="-my-2 hidden h-[62px] w-[54px] shrink-0 object-none [image-rendering:pixelated] min-[532px]:block"
          />

          <div class="min-w-0 flex-1">
            <NuxtLink
              :to="`/help-center/tickets/${item.id}`"
              class="block truncate text-white hover:text-white hover:underline"
            >
              {{ item.title }}
            </NuxtLink>

            <p class="m-0 text-sm leading-[1.4]">
              <OfficialHelpTicketStatus :open="item.open" class="mr-2" />
              <span>{{ categoryName(item.category_id) }}</span>
              <span v-if="item.created_at">
                · {{ displayDate(item.created_at) }}</span
              >
              <span v-if="staff && item.author">
                · {{ item.author.username }}</span
              >
            </p>
          </div>

          <div
            class="flex shrink-0 flex-col gap-1 text-sm min-[532px]:flex-row min-[532px]:gap-4"
          >
            <NuxtLink
              :to="`/help-center/tickets/${item.id}`"
              class="text-white hover:text-white hover:underline"
            >
              {{ t("View") }}
            </NuxtLink>

            <NuxtLink
              :to="`/help-center/tickets/edit/${item.id}`"
              class="text-white hover:text-white hover:underline"
            >
              {{ t("Edit") }}
            </NuxtLink>

            <button
              v-if="item.can_delete"
              type="button"
              class="min-h-0 justify-start rounded-none border-0 bg-transparent p-0 text-sm font-normal text-[#ff7aa8] hover:text-[#ff7aa8] hover:underline hover:brightness-100"
              :disabled="busy"
              @click="remove(item.id)"
            >
              {{ t("Delete") }}
            </button>
          </div>
        </li>
      </ul>

      <nav
        v-if="lastPage > 1"
        class="mt-6 flex items-center justify-center gap-4"
        :aria-label="t('Pages')"
      >
        <button
          type="button"
          :class="[officialHelpButtons.blue, officialHelpSmallButton]"
          :disabled="busy || page === 1"
          @click="run(() => load(page - 1))"
        >
          {{ t("Previous") }}
        </button>

        <span class="text-white">{{ page }} / {{ lastPage }}</span>

        <button
          type="button"
          :class="[officialHelpButtons.blue, officialHelpSmallButton]"
          :disabled="busy || page === lastPage"
          @click="run(() => load(page + 1))"
        >
          {{ t("Next") }}
        </button>
      </nav>
    </template>

    <template #aside>
      <OfficialHelpAside :title="t('How tickets work')">
        <p class="m-0 leading-[1.4]">
          {{
            t(
              "Send a ticket when you need help from staff. You can follow the answers here, reply, and close the ticket when your problem is solved.",
            )
          }}
        </p>

        <NuxtLink
          to="/help-center/tickets/create"
          :class="officialHelpButtons.green"
          class="w-full"
        >
          {{ t("Create a ticket") }}
        </NuxtLink>

        <NuxtLink
          to="/help-center"
          class="text-center text-white hover:text-white hover:underline"
        >
          {{ t("Back to the help center") }}
        </NuxtLink>
      </OfficialHelpAside>
    </template>
  </OfficialHelpColumns>
</template>
