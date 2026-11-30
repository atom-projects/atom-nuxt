<script setup lang="ts">
import type { Data } from "~/utils/api";
import { displayDate } from "~/utils/date";

const props = defineProps<{ ticket: Data<"Ticket">; categoryName: string }>();

const emit = defineEmits<{ changed: [] }>();

const { t } = useLocale();

const { api } = useApi();

const { session } = useSession();

const { busy, error, fields, success, run } = usePage();

const router = useRouter();

const reply = ref("");

const mine = (author: Data<"PublicUser"> | null) =>
  !!author && author.id === session.user?.id;

async function toggle() {
  await run(async () => {
    await api(`/support/tickets/${props.ticket.id}/toggle-status`, "POST");

    emit("changed");
  });
}

async function remove() {
  if (!window.confirm(t("Delete this support ticket and its replies?"))) {
    return;
  }

  await run(async () => {
    await api(`/support/tickets/${props.ticket.id}`, "DELETE");

    await router.push("/help-center");
  });
}

async function postReply() {
  await run(async () => {
    await api(`/support/tickets/${props.ticket.id}/replies`, "POST", {
      content: reply.value,
    });

    reply.value = "";

    emit("changed");
  }, "Your reply has been sent.");
}

async function removeReply(replyId: number) {
  if (!window.confirm(t("Delete this reply?"))) {
    return;
  }

  await run(async () => {
    await api(`/support/replies/${replyId}`, "DELETE");

    emit("changed");
  });
}
</script>

<template>
  <AppNotice :error="error" :fields="fields" :success="success" />

  <h1
    class="font-ubuntu-condensed m-0 mb-[0.3em] text-4xl leading-[1.2] font-normal [overflow-wrap:anywhere] text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
  >
    {{ ticket.title }}
  </h1>

  <div
    class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-[1.4]"
  >
    <OfficialHelpTicketStatus :open="ticket.open" />

    <span v-if="categoryName">{{ categoryName }}</span>

    <span v-if="ticket.created_at">
      {{ t("Opened :date", { date: displayDate(ticket.created_at, true) }) }}
    </span>

    <span v-if="ticket.author && !mine(ticket.author)">
      {{ t("by :name", { name: ticket.author.username }) }}
    </span>
  </div>

  <div class="mt-4 flex flex-wrap gap-3">
    <button
      type="button"
      :class="[
        ticket.open ? officialHelpButtons.yellow : officialHelpButtons.green,
        officialHelpSmallButton,
      ]"
      :disabled="busy"
      @click="toggle"
    >
      {{ t(ticket.open ? "Close ticket" : "Re-open ticket") }}
    </button>

    <NuxtLink
      :to="`/help-center/tickets/edit/${ticket.id}`"
      :class="[officialHelpButtons.blue, officialHelpSmallButton]"
    >
      {{ t("Edit ticket") }}
    </NuxtLink>

    <button
      v-if="ticket.can_delete"
      type="button"
      :class="[officialHelpButtons.red, officialHelpSmallButton]"
      :disabled="busy"
      @click="remove"
    >
      {{ t("Delete ticket") }}
    </button>
  </div>

  <hr :class="officialHelpDivider" />

  <div class="grid gap-5">
    <OfficialHelpTicketMessage
      :author="ticket.author"
      :content="ticket.content"
      :created-at="ticket.created_at"
      :mine="mine(ticket.author)"
    />

    <OfficialHelpTicketMessage
      v-for="item in ticket.replies || []"
      :key="item.id"
      :author="item.author"
      :content="item.content"
      :created-at="item.created_at"
      :mine="mine(item.author)"
    >
      <template v-if="item.can_delete" #actions>
        <button
          type="button"
          class="min-h-0 rounded-none border-0 bg-transparent p-0 text-xs font-normal text-[#b00049] underline hover:text-[#b00049] hover:brightness-100"
          :disabled="busy"
          @click="removeReply(item.id)"
        >
          {{ t("Delete reply") }}
        </button>
      </template>
    </OfficialHelpTicketMessage>

    <p
      v-if="!ticket.replies?.length"
      class="m-0 text-center text-sm leading-[1.4]"
    >
      {{ t("No replies yet. Our staff will answer here as soon as they can.") }}
    </p>
  </div>

  <hr :class="officialHelpDivider" />

  <form v-if="ticket.open" class="m-0 block" @submit.prevent="postReply">
    <h2 :class="officialHelpHeading" class="mb-3">{{ t("Your reply") }}</h2>

    <div class="overflow-hidden rounded-[5px] border-[3px] border-[#275d8e]">
      <TicketEditor v-model="reply" :disabled="busy" />
    </div>

    <div class="mt-6 flex justify-end">
      <button type="submit" :class="officialHelpButtons.green" :disabled="busy">
        {{ t("Send reply") }}
      </button>
    </div>
  </form>

  <div v-else class="rounded-[3px] bg-[#103960] p-3 text-center leading-[1.4]">
    {{ t("This ticket is closed. Re-open it if you still need help.") }}
  </div>
</template>
