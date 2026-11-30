<script setup lang="ts">
definePageMeta({
  layout: "default",
  validate: (route) =>
    ["account", "password", "two-factor", "session-logs"].includes(
      String(route.params.tab),
    ),
  auth: true,
  alias: ["/settings/:tab"],
});

const { t } = useLocale();

const route = useRoute();

const tab = computed(() => String(route.params.tab || "account"));

const base = computed(() =>
  route.path.startsWith("/settings/") ? "/settings" : "/user/settings",
);

const tabs = computed(() =>
  [
    ["Account", "account"],
    ["Password", "password"],
    ["Two-factor", "two-factor"],
    ["Session logs", "session-logs"],
  ].map(([label, path]) => ({ label: label!, path: `${base.value}/${path}` })),
);

const headings: Record<string, string> = {
  account: "Account settings",
  password: "Change password",
  "two-factor": "Two-factor authentication",
  "session-logs": "Session logs",
};

const heading =
  "font-ubuntu-condensed m-0 leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]";

useSeoMeta({ title: () => t(headings[tab.value] || "Settings") });
</script>

<template>
  <OfficialAccountBar :title="t('Settings')" :tabs="tabs" />

  <div
    class="min-[959px]:grid min-[959px]:grid-cols-[minmax(0,1fr)_353px] min-[959px]:items-start min-[959px]:gap-6"
  >
    <section class="mb-6 min-w-0">
      <template v-if="tab === 'two-factor'">
        <h2 :class="heading" class="mb-3 text-2xl">
          {{ t(headings[tab]!) }}
        </h2>

        <p class="m-0 mb-3 leading-[1.4]">
          {{
            t(
              "Two-factor authentication makes your account much harder to steal. When it is on, you log in with your password and a code from your phone.",
            )
          }}
        </p>

        <OfficialAccountTwoFactor />
      </template>

      <template v-else>
        <h2 :class="heading" class="mb-3 text-4xl">
          {{ t(headings[tab] || "Account settings") }}
        </h2>

        <p v-if="tab === 'session-logs'" class="m-0 mb-6 leading-[1.4]">
          {{
            t(
              "These are the devices that logged in to your account. If you do not know one of them, change your password.",
            )
          }}
        </p>

        <OfficialAccountSessions v-if="tab === 'session-logs'" />

        <OfficialAccountForm
          v-else
          :key="tab"
          :tab="tab === 'password' ? 'password' : 'account'"
        />
      </template>
    </section>

    <OfficialAccountAside class="min-[959px]:mt-[65px]" />
  </div>
</template>
