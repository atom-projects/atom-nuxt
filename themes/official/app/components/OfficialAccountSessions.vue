<script setup lang="ts">
import AppNotice from "~/components/AppNotice.vue";
import type { Data } from "~/utils/api";

const { t, locale } = useLocale();

const { api } = useApi();

const { error, fields, run } = usePage();

const sessions = ref<Data<"Session">[]>([]);

const loaded = ref(false);

onMounted(() =>
  run(async () => {
    try {
      sessions.value = (await api<Data<"Session">[]>("/me/sessions")).data;
    } finally {
      loaded.value = true;
    }
  }),
);

function lastActive(value: string): string {
  const seconds = Math.round((Date.now() - new Date(value).getTime()) / 1000);

  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ];

  const [unit, duration]: [Intl.RelativeTimeFormatUnit, number] = units.find(
    ([, duration]) => Math.abs(seconds) >= duration,
  ) || ["second", 1];

  return new Intl.RelativeTimeFormat(locale.value.replace("_", "-"), {
    numeric: "always",
  }).format(-Math.max(1, Math.floor(seconds / duration)), unit);
}

const columns = [
  "IP address",
  "This device",
  "Desktop",
  "Platform",
  "Browser",
  "Last active",
];

const cell =
  "border-0 px-[3px] py-1 text-left align-top text-base leading-[1.4] min-[767px]:border-b min-[767px]:border-solid min-[767px]:border-[#0e3955] min-[767px]:px-3 min-[767px]:py-3 max-[766px]:flex max-[766px]:justify-between max-[766px]:gap-3 max-[766px]:before:text-white max-[766px]:before:content-[attr(data-label)]";
</script>

<template>
  <AppNotice :error="error" :fields="fields" />

  <table class="m-0 w-full border-collapse text-base max-[766px]:block">
    <thead class="max-[766px]:hidden">
      <tr>
        <th
          v-for="heading in columns"
          :key="heading"
          class="border-0 border-b-2 border-solid border-[#0e3955] px-3 py-2 text-left text-base leading-[1.4] font-normal whitespace-nowrap text-white"
        >
          {{ t(heading) }}
        </th>
      </tr>
    </thead>

    <tbody class="max-[766px]:block">
      <tr
        v-for="(item, index) in sessions"
        :key="index"
        class="max-[766px]:block max-[766px]:border-0 max-[766px]:border-b max-[766px]:border-solid max-[766px]:border-[#0e3955] max-[766px]:py-3 max-[766px]:last:border-b-0"
      >
        <td :class="cell" :data-label="t('IP address')" class="text-white">
          {{ item.ip_address }}
        </td>

        <td :class="cell" :data-label="t('This device')">
          {{ t(item.is_current_device ? "Yes" : "No") }}
        </td>

        <td :class="cell" :data-label="t('Desktop')">
          {{ t(item.agent.is_desktop ? "Yes" : "No") }}
        </td>

        <td :class="cell" :data-label="t('Platform')">
          {{ item.agent.platform || "" }}
        </td>

        <td :class="cell" :data-label="t('Browser')">
          {{ item.agent.browser || "" }}
        </td>

        <td
          :class="cell"
          :data-label="t('Last active')"
          class="whitespace-nowrap"
        >
          <time :datetime="item.last_active">
            {{ lastActive(item.last_active) }}
          </time>
        </td>
      </tr>

      <tr v-if="loaded && !sessions.length" class="max-[766px]:block">
        <td
          :colspan="columns.length"
          class="border-0 px-3 py-3 text-center max-[766px]:block"
        >
          {{ t("No session logs found") }}
        </td>
      </tr>
    </tbody>
  </table>
</template>
