<script setup lang="ts">
import AppNotice from "~/components/AppNotice.vue";
import type { Data } from "~/utils/api";

definePageMeta({ layout: false });

const { t } = useLocale();

const { api, safeUrl } = useApi();

const { session } = useSession();

const { hotel, logo } = useOfficialBrand();

const route = useRoute();

const { data: status, error: statusError } = await useAsyncData(
  computed(() => `status-page:${route.fullPath}`),
  async () =>
    (
      await api<Data<"Status">>(
        `/status?page=${encodeURIComponent(String(route.query.page || 1))}`,
      )
    ).data,
);

if (status.value?.maintenance === false) {
  await navigateTo(session.user ? "/user/me" : "/", { replace: true });
}

if (
  status.value?.maintenance &&
  session.user &&
  session.restriction !== "maintenance"
) {
  await navigateTo("/user/me", { replace: true });
}

useSeoMeta({
  title: () => `${session.bootstrap.hotel_name} - ${t("Maintenance")}`,
  robots: "noindex, nofollow",
});

const page = computed(() => status.value?.tasks.current_page || 1);

function taskAvatar(user: { look: string }) {
  return safeUrl(
    `${session.bootstrap.assets?.avatar || ""}${encodeURIComponent(user.look)}&direction=3&head_direction=3&gesture=sml&headonly=1`,
  );
}

const pager =
  "rounded-[3px] border-2 border-solid border-[#2a9cde] bg-[#0f7dbc] px-4 py-1.5 text-white uppercase hover:bg-[#2a9cde] hover:text-white";
</script>

<template>
  <OfficialPage>
    <template #header>
      <header class="block bg-[#069]">
        <div
          class="mx-auto flex min-h-[70px] max-w-[1200px] items-center px-3 min-[767px]:py-1.5"
        >
          <span class="flex h-[46px] items-center min-[767px]:h-[73px]">
            <img
              :src="logo"
              :alt="hotel"
              class="max-h-[46px] [image-rendering:pixelated] min-[767px]:max-h-[74px]"
            />
          </span>

          <OfficialAccountStaffLogin />
        </div>
      </header>
    </template>

    <AppNotice :error="statusError?.message" />

    <OfficialAccountStatus
      image="/assets/images/maintenance/fireman.png"
      :title="t('Maintenance break!')"
    >
      <RichText
        class="mx-auto max-w-[600px] leading-[1.4]! [&_a]:text-white! [&>:last-child]:mb-0"
        :html="status?.maintenance_message || ''"
      />
    </OfficialAccountStatus>

    <section
      v-if="status?.tasks.items.length"
      class="mx-auto mb-6 max-w-[600px]"
    >
      <h2
        class="font-ubuntu-condensed m-0 mb-3 text-xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ t("What we are working on") }}
      </h2>

      <ul class="m-0 list-none p-0">
        <li
          v-for="task in status.tasks.items"
          :key="task.id"
          class="flex items-center gap-3 border-0 border-b border-solid border-[#0e3955] py-3 last:border-b-0"
        >
          <span
            class="flex size-[54px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#103960]"
          >
            <img
              v-if="task.user"
              :src="taskAvatar(task.user)"
              alt=""
              class="max-w-none [image-rendering:pixelated]"
            />

            <span
              v-else
              class="official-sprite block size-4 [--sprite-2x:-398px_-508px] [--sprite:-489px_-612px]"
              aria-hidden="true"
            ></span>
          </span>

          <span class="min-w-0 flex-1">
            <span class="block text-white [overflow-wrap:anywhere]">
              {{ task.task }}
            </span>

            <span v-if="task.user" class="block text-sm">
              {{ t("By: :user", { user: task.user.username }) }}
            </span>
          </span>

          <span
            class="shrink-0 rounded-[3px] px-2 py-0.5 text-sm"
            :class="
              task.completed
                ? 'bg-[#00813e] text-white'
                : 'bg-[#ffb900] text-black'
            "
          >
            {{ t(task.completed ? "Completed" : "In progress") }}
          </span>
        </li>
      </ul>

      <nav
        v-if="page > 1 || status.tasks.has_more"
        class="mt-3 flex justify-between"
        :aria-label="t('Pagination')"
      >
        <NuxtLink
          v-if="page > 1"
          :class="pager"
          :to="{ path: '/maintenance', query: { page: page - 1 } }"
        >
          {{ t("Previous") }}
        </NuxtLink>

        <NuxtLink
          v-if="status.tasks.has_more"
          :class="pager"
          class="ml-auto"
          :to="{ path: '/maintenance', query: { page: page + 1 } }"
        >
          {{ t("Next") }}
        </NuxtLink>
      </nav>
    </section>
  </OfficialPage>
</template>
