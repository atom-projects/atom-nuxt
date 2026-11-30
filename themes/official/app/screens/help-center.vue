<script setup lang="ts">
import RichText from "~/components/RichText.vue";
import type { Data } from "~/utils/api";

definePageMeta({ auth: true, support: "index" });

const { t } = useLocale();

const { safeUrl } = useApi();

const { session } = useSession();

const { error, fields, run } = usePage();

const help = useOfficialHelpTickets();

const categories = ref<Data<"SupportCategory">[]>([]);

const openTickets = ref<Data<"Ticket">[]>([]);

const loading = ref(true);

const articles = computed(() =>
  categories.value.filter((category) => !category.small_box),
);

const boxes = computed(() =>
  categories.value.filter((category) => category.small_box),
);

function imageUrl(image: string) {
  return safeUrl(
    image.startsWith("/") || /^https?:/.test(image)
      ? image
      : `/assets/images/help-center/${image}`,
  );
}

const expanded = reactive<Record<number, boolean>>({});

useSeoMeta({ title: () => t("Help center") });

onMounted(() =>
  run(async () => {
    try {
      [categories.value, openTickets.value] = await Promise.all([
        help.categories(),
        help.openTickets(),
      ]);
    } finally {
      loading.value = false;
    }
  }),
);
</script>

<template>
  <AppNotice :error="error" :fields="fields" />

  <OfficialHelpColumns>
    <h1
      class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
    >
      {{ t("Help center") }}
    </h1>

    <p class="m-0 mb-6 leading-[1.4]">
      {{
        t(
          "Stuck, unsure or worried about something in :hotel? Most answers are right here. If you still need a hand, send our staff a ticket and we will get back to you.",
          { hotel: session.bootstrap.hotel_name },
        )
      }}
    </p>

    <p v-if="loading" class="m-0 leading-[1.4]">{{ t("Loading...") }}</p>

    <template v-for="(category, index) in articles" :key="category.id">
      <hr v-if="index > 0" :class="officialHelpDivider" />

      <section class="flow-root">
        <h2 :class="officialHelpHeading" class="mb-3">
          {{ category.name }}
        </h2>

        <img
          v-if="category.image_url && imageUrl(category.image_url)"
          class="mx-auto mb-3 block max-w-full min-[532px]:float-right min-[532px]:mb-3 min-[532px]:ml-6 min-[532px]:max-w-[40%]"
          :src="imageUrl(category.image_url)"
          alt=""
        />

        <RichText :html="category.content" :class="officialHelpProse" />

        <a
          v-if="safeUrl(category.button_url)"
          :class="officialHelpButtons.blue"
          class="mt-4"
          :href="safeUrl(category.button_url)"
        >
          {{ category.button_text || t("Read more") }}
        </a>
      </section>
    </template>

    <p v-if="!loading && !categories.length" class="m-0 leading-[1.4]">
      {{ t("There are no help topics yet. You can still send us a ticket.") }}
    </p>

    <template #aside>
      <OfficialHelpOpenTickets :tickets="openTickets" :loading="loading" />

      <OfficialBox
        v-for="category in boxes"
        :key="category.id"
        :title="category.name"
      >
        <RichText
          :id="`help-box-${category.id}`"
          :html="category.content"
          :class="[
            officialHelpProse,
            { 'line-clamp-5': !expanded[category.id] },
          ]"
        />

        <button
          type="button"
          class="m-0 block min-h-0 rounded-none border-0 bg-transparent p-0 text-left text-base leading-[1.4] font-normal text-white hover:text-white hover:underline hover:brightness-100"
          :aria-expanded="!!expanded[category.id]"
          :aria-controls="`help-box-${category.id}`"
          @click="expanded[category.id] = !expanded[category.id]"
        >
          {{ t(expanded[category.id] ? "Show less" : "Read more") }}
        </button>

        <a
          v-if="safeUrl(category.button_url)"
          class="block text-white hover:text-white hover:underline"
          :href="safeUrl(category.button_url)"
        >
          {{ category.button_text || t("Read more") }}
        </a>
      </OfficialBox>

      <OfficialBox :title="t('Hotel rules')">
        <p class="m-0 leading-[1.4]">
          {{
            t(
              "Not sure what is allowed? The :hotel Way explains how we keep the hotel safe and fun for everyone.",
              { hotel: session.bootstrap.hotel_name },
            )
          }}
        </p>

        <NuxtLink
          to="/help-center/rules"
          class="text-white hover:text-white hover:underline"
        >
          {{ t("Read the hotel rules") }}
        </NuxtLink>
      </OfficialBox>
    </template>
  </OfficialHelpColumns>
</template>
