<script setup lang="ts">
import type { Data } from "~/utils/api";

defineProps<{ title: string }>();

const { t } = useLocale();

const { api } = useApi();

const { hotel } = useOfficialBrand();

const query = ref("");

const hideEmpty = ref(false);

const { data: groups, error } = await useAsyncData(
  "official-community:teams",
  async () => (await api<Data<"StaffGroup">[]>("/teams")).data,
  { default: () => [] },
);

const visibleGroups = computed(() =>
  groups.value.filter(
    (group) =>
      `${group.name} ${group.description || ""}`
        .toLowerCase()
        .includes(query.value.toLowerCase()) &&
      (!hideEmpty.value || group.users.length),
  ),
);
</script>

<template>
  <AppNotice :error="error?.message" />

  <h1 :class="officialCommunityHeading" class="mb-[0.6em] text-4xl">
    {{ title }}
  </h1>

  <div
    class="flex flex-col min-[959px]:flex-row-reverse min-[959px]:items-start"
  >
    <div class="mb-6 min-[959px]:mb-0 min-[959px]:w-[304px]">
      <aside
        class="overflow-hidden rounded-[3px] bg-[#0b6395] px-3 py-6 min-[532px]:px-6"
      >
        <h2
          class="font-ubuntu-condensed m-0 -mx-3 -mt-6 mb-3 bg-[#0e3955] px-3 py-1.5 text-2xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_#000] min-[532px]:-mx-6 min-[532px]:px-6"
        >
          {{ t("Find a team") }}
        </h2>

        <input
          v-model="query"
          type="search"
          :class="officialInput"
          :aria-label="t('Search teams…')"
          :placeholder="t('Search teams…')"
        />

        <label
          class="mt-3 flex cursor-pointer items-center gap-2 text-base leading-[1.4] font-normal text-white"
        >
          <input
            v-model="hideEmpty"
            type="checkbox"
            class="size-4 rounded-[3px] border-2 border-[#275d8e] bg-[#ccd8df] text-[#0f7dbc] focus:ring-0 focus:ring-offset-0"
          />
          {{ t("Hide empty teams") }}
        </label>
      </aside>

      <OfficialBox
        :title="t('Join a team')"
        class="mt-6 hidden min-[959px]:block"
      >
        {{
          t(
            "Teams build events, rooms and fun for everyone in :hotel. See a team you would love to be part of? Check the",
            { hotel },
          )
        }}
        <NuxtLink to="/community/team-applications">
          {{ t("team applications") }}</NuxtLink>.
      </OfficialBox>
    </div>

    <div class="w-full min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6">
      <section
        v-for="group in visibleGroups"
        :key="group.id"
        class="border-b border-solid border-[#0e3955] pb-6 not-first:pt-6 last:border-b-0"
      >
        <OfficialCommunityGroupHeading
          :name="group.name"
          :description="group.description"
          :badge="group.badge"
          :color="group.color"
        >
          <span
            class="font-ubuntu rounded-[6px] bg-[#103960] px-1.5 py-0.5 text-sm leading-[1.4] normal-case [text-shadow:none]"
          >
            {{ group.users.length }}
            {{ t(group.users.length === 1 ? "member" : "members") }}
          </span>
        </OfficialCommunityGroupHeading>

        <div
          v-if="group.users.length"
          class="mt-3 grid grid-cols-1 gap-3 min-[532px]:grid-cols-2 min-[1199px]:grid-cols-3"
        >
          <OfficialCommunityMember
            v-for="user in group.users"
            :key="user.id"
            :user="user"
            :background="group.background"
            :role="group.name"
          />
        </div>

        <p v-else class="m-0 mt-3 leading-[1.4] italic">
          {{ t("We currently have no staff in this team") }}
        </p>
      </section>

      <p v-if="!groups.length" class="m-0 leading-[1.4]">
        {{ t("There are no teams to display right now.") }}
        {{ t("Please check back later.") }}
      </p>

      <p v-else-if="!visibleGroups.length" class="m-0 leading-[1.4]">
        {{ t("No teams match your search.") }}
      </p>
    </div>
  </div>
</template>
