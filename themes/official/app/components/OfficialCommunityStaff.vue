<script setup lang="ts">
import type { Data } from "~/utils/api";

defineProps<{ title: string }>();

const { t } = useLocale();

const { api } = useApi();

const { hotel } = useOfficialBrand();

const {
  data: groups,
  error,
  status,
} = await useAsyncData(
  "official-community:staff",
  async () => (await api<Data<"StaffGroup">[]>("/staff")).data,
  { default: () => [] },
);
</script>

<template>
  <AppNotice :error="error?.message" />

  <h1 :class="officialCommunityHeading" class="mb-[0.6em] text-4xl">
    {{ title }}
  </h1>

  <div class="min-[959px]:flex min-[959px]:items-start">
    <div class="w-full min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6">
      <section
        v-for="group in groups"
        :key="group.id"
        class="border-b border-solid border-[#0e3955] pb-6 not-first:pt-6 last:border-b-0"
      >
        <OfficialCommunityGroupHeading
          :name="group.name"
          :description="group.description"
          :badge="group.badge"
          :color="group.color"
        />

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
          {{ t("We currently have no staff in this position") }}
        </p>
      </section>

      <p v-if="!groups.length && status !== 'pending'" class="m-0">
        {{ t("There are no members in this group yet.") }}
      </p>
    </div>

    <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
      <OfficialBox :title="t(':hotel staff', { hotel })">
        {{
          t(
            "The :hotel staff team is one big happy family, each staff member has a different role and duties to fulfill.",
            { hotel },
          )
        }}
        <br /><br />
        {{
          t(
            "Most of our team usually consists of players that have been around :hotel for quite a while, but this does not mean we only recruit old & known players, we recruit those who shine out to us!",
            { hotel },
          )
        }}
      </OfficialBox>

      <OfficialBox :title="t('Apply for staff')">
        {{
          t(
            "Every now and then staff applications may open up. Once they do we always make sure to post a news article explaining the process - So make sure you keep an eye out for those in you are interested in joining the :hotel staff team.",
            { hotel },
          )
        }}
        <br /><br />
        {{ t("You can also look at the") }}
        <NuxtLink to="/community/staff-applications">
          {{ t("staff applications page") }}</NuxtLink>{{
          t(", which shows all our open positions.")
        }}
      </OfficialBox>
    </div>
  </div>
</template>
