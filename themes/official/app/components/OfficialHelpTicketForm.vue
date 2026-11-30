<script setup lang="ts">
import type { Data } from "~/utils/api";

const props = defineProps<{
  categories: Data<"SupportCategory">[];
  ticket?: Data<"Ticket"> | null;
}>();

const emit = defineEmits<{ saved: []; cancel: [] }>();

const { t } = useLocale();

const { api } = useApi();

const { busy, error, fields, success, run } = usePage();

const router = useRouter();

const form = reactive({
  category_id: String(
    props.ticket?.category_id || props.categories[0]?.id || "",
  ),
  title: props.ticket?.title || "",
  content: props.ticket?.content || "",
});

async function save() {
  await run(async () => {
    const id = props.ticket?.id;

    const result = await api<Data<"Ticket">>(
      `/support/tickets${id ? `/${id}` : ""}`,
      id ? "PUT" : "POST",
      { ...form, category_id: Number(form.category_id) },
    );

    if (id) {
      emit("saved");
    } else {
      await router.push(`/help-center/tickets/${result.data.id}`);
    }
  }, "Your ticket has been saved.");
}
</script>

<template>
  <AppNotice :error="error" :fields="fields" :success="success" />

  <form class="m-0 block" @submit.prevent="save">
    <div :class="officialHelpFormBox" class="grid gap-4">
      <label :class="officialHelpLabel">
        {{ t("What is your question about?") }}
        <select
          v-model="form.category_id"
          :class="officialHelpSelect"
          class="mt-1.5"
          required
        >
          <option
            v-for="category in categories"
            :key="category.id"
            :value="String(category.id)"
          >
            {{ category.name }}
          </option>
        </select>
      </label>

      <label :class="officialHelpLabel">
        {{ t("Title") }}
        <input
          v-model="form.title"
          :class="officialInput"
          class="mt-1.5"
          required
          minlength="10"
          maxlength="255"
          :placeholder="t('Enter a title for your ticket')"
        />
        <small class="mt-1.5 block text-sm leading-[1.4] text-[#7ecaee]">
          {{ t("At least 10 characters. Say what happened in a few words.") }}
        </small>
      </label>

      <div>
        <p :class="officialHelpLabel" class="mb-1.5">{{ t("Message") }}</p>

        <div
          class="overflow-hidden rounded-[5px] border-[3px] border-[#275d8e]"
        >
          <TicketEditor v-model="form.content" :disabled="busy" />
        </div>
      </div>
    </div>

    <div class="mt-6 flex flex-wrap justify-end gap-3">
      <button
        v-if="ticket"
        type="button"
        :class="officialHelpButtons.blue"
        @click="emit('cancel')"
      >
        {{ t("Cancel") }}
      </button>

      <button type="submit" :class="officialHelpButtons.green" :disabled="busy">
        {{ t(ticket ? "Update ticket" : "Submit ticket") }}
      </button>
    </div>
  </form>
</template>
