<script setup lang="ts">
import AppNotice from "~/components/AppNotice.vue";
import type { Data } from "~/utils/api";

definePageMeta({ layout: "default" });

const { t } = useLocale();

const { banType } = useServerLabels();

const { api, safeUrl } = useApi();

const { session } = useSession();

const { data: ban, error: statusError } = await useAsyncData(
  "status-page:/banned",
  async () => (await api<Data<"BanInfo"> | null>("/ban")).data,
);

if (!ban.value && !statusError.value) {
  await navigateTo(session.user ? "/user/me" : "/login", { replace: true });
}

useSeoMeta({
  title: () => `${session.bootstrap.hotel_name} - ${t("Banned")}`,
  robots: "noindex, nofollow",
});

const discord = computed(() => safeUrl(session.bootstrap.discord_url));

function expiry(timestamp: number | null): string {
  if (timestamp === null) {
    return t("Never");
  }

  const date = new Date(timestamp * 1000);

  return `${date.getUTCFullYear()}/${String(date.getUTCMonth() + 1).padStart(
    2,
    "0",
  )}/${String(date.getUTCDate()).padStart(2, "0")}`;
}

const row =
  "flex justify-between gap-6 border-0 border-b border-solid border-[#0e3955] py-2 last:border-b-0";
</script>

<template>
  <AppNotice :error="statusError?.message" />

  <OfficialAccountStatus
    circle
    image="/assets/images/angry_frank.png"
    :title="
      t('You are banned from :hotel', { hotel: session.bootstrap.hotel_name })
    "
  >
    <p class="m-0 leading-[1.4]">
      {{
        t(
          "Frank has closed the hotel doors for your account. You can see the details of your ban below.",
        )
      }}
    </p>

    <dl
      v-if="ban"
      class="mx-auto my-6 max-w-[480px] rounded-[3px] bg-[#103960] px-6 py-3 text-left"
    >
      <div :class="row">
        <dt class="text-white">{{ t("Ban type") }}</dt>
        <dd class="m-0 text-right">{{ banType(ban.type) }}</dd>
      </div>

      <div :class="row">
        <dt class="text-white">{{ t("Reason") }}</dt>
        <dd class="m-0 text-right [overflow-wrap:anywhere]">
          {{ ban.ban_reason }}
        </dd>
      </div>

      <div :class="row">
        <dt class="text-white">{{ t("Expires") }}</dt>
        <dd class="m-0 text-right">{{ expiry(ban.ban_expire) }}</dd>
      </div>
    </dl>

    <p class="m-0 leading-[1.4]">
      {{
        t(
          discord
            ? "Do you think this is a mistake? Talk to our staff on our Discord server."
            : "Do you think this is a mistake? Ask our staff in the help center.",
        )
      }}
    </p>

    <a
      v-if="discord"
      :href="discord"
      target="_blank"
      rel="noopener noreferrer"
      :class="[officialButton, 'mx-auto mt-6 w-max! hover:text-white']"
    >
      {{ t("Join Discord") }}
    </a>

    <NuxtLink
      v-else
      to="/help-center"
      :class="[officialButton, 'mx-auto mt-6 w-max! hover:text-white']"
    >
      {{ t("Help center") }}
    </NuxtLink>
  </OfficialAccountStatus>
</template>
