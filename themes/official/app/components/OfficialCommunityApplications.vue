<script setup lang="ts">
import type { Data } from "~/utils/api";

type Position = Data<"Position"> & { group_description?: string | null };

const props = defineProps<{ section: string; title: string }>();

const { t, locale } = useLocale();

const { api } = useApi();

const { session } = useSession();

const { hotel } = useOfficialBrand();

const route = useRoute();

const { busy, error, fields, success, run } = usePage();

const application = ref("");

const captcha = ref<Record<string, string>>({});

const id = String(route.params.id || "");

const team = props.section === "team-applications";

const {
  data,
  error: initialError,
  refresh,
} = await useAsyncData(`official-community:${props.section}:${id}`, async () =>
  id
    ? {
        position: (
          await api<Position>(`/applications/${encodeURIComponent(id)}`)
        ).data,
        positions: [] as Position[],
      }
    : {
        position: null,
        positions: (
          await api<Position[]>(`/applications?kind=${team ? "team" : "rank"}`)
        ).data,
      },
);

const position = computed(() => data.value?.position);

const positions = computed(() => data.value?.positions || []);

const statusLabels: Record<string, string> = {
  pending: "Your application is pending",
  approved: "You have been approved",
  rejected: "Your application was rejected",
};

const statusColors: Record<string, string> = {
  pending: "bg-[#ffb900] text-[#593b00]",
  approved: "bg-[#00813e] text-white",
  rejected: "bg-[#c0174e] text-white",
};

function statusLabel(status: string) {
  return t(statusLabels[status] || "Application submitted");
}

function deadline(value: string | null) {
  return value
    ? new Intl.DateTimeFormat(locale.value.replace("_", "-"), {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "UTC",
      }).format(new Date(value))
    : t("No deadline set");
}

async function apply() {
  if (!position.value) {
    return;
  }

  await run(async () => {
    await api(`/applications/${position.value!.id}`, "POST", {
      content: application.value,
      ...captcha.value,
    });

    application.value = "";

    await refresh();
  }, "Your application has been submitted.");
}

const greenButton =
  "inline-block rounded-[5px] border-2 border-solid border-[#8eda55] bg-[#00813e] px-4 py-2 text-base leading-[1.2] text-white uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] hover:border-[#b9f373] hover:bg-[#00ab54] hover:text-white active:translate-y-0.5 active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)]";

const yellowButton =
  "inline-block rounded-[5px] border-2 border-solid border-[#ffea00] bg-[#ffb900] px-4 py-2 text-base leading-[1.2] text-[#593b00] uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] hover:border-[#fff57a] hover:bg-[#ffd200] hover:text-[#593b00] active:translate-y-0.5 active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)]";
</script>

<template>
  <AppNotice
    :error="error || initialError?.message"
    :fields="fields"
    :success="success"
  />

  <h1 :class="officialCommunityHeading" class="mb-[0.6em] text-4xl">
    {{ title }}
  </h1>

  <div class="min-[959px]:flex min-[959px]:items-start">
    <div class="w-full min-[959px]:w-[calc(100%-304px)] min-[959px]:pr-6">
      <template v-if="position">
        <OfficialCommunityGroupHeading
          :name="
            t('You are applying for :position', {
              position: position.name || '',
            })
          "
          :description="
            t('Please fill out the fields below to apply for :position', {
              position: position.name || '',
            })
          "
          :badge="position.badge"
          :color="position.color"
        />

        <p
          v-if="position.application_status"
          class="mt-6 mb-0 rounded-[3px] bg-[#103960] p-6 text-white"
          role="status"
        >
          {{ statusLabel(position.application_status) }}
        </p>

        <form
          v-else
          class="mt-6 grid gap-3 rounded-[3px] bg-[#103960] p-3 min-[532px]:p-6"
          @submit.prevent="apply"
        >
          <label class="block text-base leading-[1.4] font-normal text-white">
            {{ t("Username") }}
            <input
              :class="officialInput"
              class="mt-1.5 opacity-80"
              :value="session.user?.username"
              readonly
            />
          </label>

          <label class="block text-base leading-[1.4] font-normal text-white">
            {{ t("About you") }}
            <textarea
              v-model="application"
              :class="officialInput"
              class="mt-1.5 min-h-[180px] resize-y"
              required
              minlength="10"
              maxlength="5000"
              :placeholder="
                t('Tell us who you are and why you would be great for this.')
              "
            ></textarea>
          </label>

          <AppCaptcha v-model="captcha" :busy="busy" />

          <button
            :class="greenButton"
            class="w-full min-[532px]:ml-auto min-[532px]:w-fit"
            :disabled="busy"
          >
            {{ t("Apply for :position", { position: position.name || "" }) }}
          </button>
        </form>
      </template>

      <template v-else>
        <article
          v-for="item in positions"
          :key="item.id"
          class="border-b border-solid border-[#0e3955] pb-6 not-first:pt-6 last:border-b-0"
        >
          <OfficialCommunityGroupHeading
            :name="item.name"
            :description="item.group_description"
            :badge="item.badge"
            :color="item.color"
          >
            <span
              v-if="item.kind === 'team' && item.application_status"
              class="font-ubuntu rounded-[6px] px-1.5 py-0.5 text-sm leading-[1.4] normal-case [text-shadow:none]"
              :class="statusColors[item.application_status]"
            >
              {{
                t(
                  item.application_status.charAt(0).toUpperCase() +
                    item.application_status.slice(1),
                )
              }}
            </span>
          </OfficialCommunityGroupHeading>

          <p class="m-0 mt-3 leading-[1.4] whitespace-pre-line">
            {{ item.description }}
          </p>

          <div
            class="mt-3 flex flex-col gap-3 min-[532px]:flex-row min-[532px]:items-center min-[532px]:justify-between"
          >
            <p class="m-0 text-sm leading-[1.4] text-[#999] italic">
              {{
                t("Application deadline: :date", {
                  date: deadline(item.apply_to),
                })
              }}
            </p>

            <p
              v-if="item.application_status"
              class="m-0 rounded-[5px] bg-[#103960] px-4 py-2 text-white"
            >
              {{
                item.kind === "rank"
                  ? t("You have already applied for :position", {
                      position: item.name || "",
                    })
                  : statusLabel(item.application_status)
              }}
            </p>

            <NuxtLink
              v-else
              :class="session.user ? greenButton : yellowButton"
              class="text-center"
              :to="session.user ? `/community/${section}/${item.id}` : '/login'"
            >
              {{
                session.user
                  ? t("Apply for :position", { position: item.name || "" })
                  : t("Login to apply")
              }}
            </NuxtLink>
          </div>
        </article>

        <div
          v-if="!positions.length"
          class="rounded-[3px] bg-[#103960] p-6 leading-[1.4]"
        >
          <h2 :class="officialCommunityHeading" class="mb-1.5 text-xl">
            {{ t(team ? "No team positions open" : "No positions open") }}
          </h2>
          <p class="m-0">
            {{
              t(
                team
                  ? "Please come back later to check for new openings. Thank you!"
                  : "Please come back at a later time to check if we have any positions open by then! Thank you for your interest.",
              )
            }}
          </p>
        </div>
      </template>
    </div>

    <div class="mt-6 min-[959px]:mt-0 min-[959px]:w-[304px]">
      <OfficialBox v-if="position" :title="t('Read before applying')">
        {{
          t(
            "Please fill out all the fields to apply for :position. Be honest and transparent. Providing incorrect information may lead to removal if hired.",
            { position: position.name || "" },
          )
        }}
      </OfficialBox>

      <OfficialBox
        v-else
        :title="
          t(team ? 'Apply for :hotel Team' : 'Apply for :hotel staff', {
            hotel,
          })
        "
      >
        {{
          t(
            team
              ? "We open team applications periodically. If you see a team you fit, do not hesitate to apply!"
              : "Here at :hotel we open up for staff applications every now and then. Sometimes you will find this page empty other times it might be filled with positions, if you ever come across a position you feel you would fit perfectly into, then do not hesitate to apply for it.",
            { hotel },
          )
        }}
      </OfficialBox>

      <OfficialBox :title="team ? t('Our teams') : t('Meet the staff')">
        {{ t("Curious who is already on board?") }}
        <NuxtLink :to="team ? '/community/teams' : '/community/staff'">
          {{ team ? t("See all teams") : t("See the staff team") }}</NuxtLink>.
      </OfficialBox>
    </div>
  </div>
</template>
