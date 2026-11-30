<script setup lang="ts">
definePageMeta({
  layout: "default",
  validate: (route) =>
    [
      "staff",
      "teams",
      "photos",
      "staff-applications",
      "team-applications",
    ].includes(String(route.params.section)),
  auth: true,
});

const { t } = useLocale();

const route = useRoute();

const section = String(route.params.section);

const titles: Record<string, string> = {
  staff: "Meet the staff",
  teams: "Our teams",
  photos: "Photos",
  "staff-applications": "Staff applications",
  "team-applications": "Team applications",
};

useSeoMeta({ title: () => t(titles[section] || "Community") });
</script>

<template>
  <OfficialCommunityPhotos v-if="section === 'photos'" />

  <OfficialCommunityStaff
    v-else-if="section === 'staff'"
    :title="t(titles.staff!)"
  />

  <OfficialCommunityTeams
    v-else-if="section === 'teams'"
    :title="t(titles.teams!)"
  />

  <OfficialCommunityApplications
    v-else
    :section="section"
    :title="t(titles[section]!)"
  />
</template>
