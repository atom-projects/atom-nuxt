<script setup lang="ts">
const { t } = useLocale();

const { session, avatar } = useSession();

const { hotel } = useOfficialBrand();

const { open: appOpen } = useOfficialAppModal();

const currencies = [
  { name: "credits", label: "Credits" },
  { name: "duckets", label: "Duckets" },
  { name: "diamonds", label: "Diamonds" },
] as const;
</script>

<template>
  <section
    v-if="session.user"
    class="relative overflow-hidden rounded-[3px] border-2 border-solid border-[#2685bc] shadow-[3px_3px_0_rgba(0,0,0,0.3)]"
  >
    <div class="official-room-wall absolute inset-x-0 top-0 h-[190px]"></div>
    <div
      class="official-room-floor absolute inset-x-0 top-[190px] bottom-0"
    ></div>

    <div
      class="relative flex flex-col items-center gap-4 p-4 min-[532px]:flex-row min-[532px]:items-end min-[532px]:gap-6 min-[532px]:p-6"
    >
      <NuxtLink
        :to="`/home/${encodeURIComponent(session.user.username)}`"
        class="relative block shrink-0 after:absolute after:bottom-1 after:left-1/2 after:h-4 after:w-16 after:-translate-x-1/2 after:rounded-[50%] after:bg-black/30 after:content-['']"
        :title="t('My home')"
      >
        <img
          class="relative z-10 block h-[220px] w-[128px] max-w-none [image-rendering:pixelated]"
          :src="
            avatar(session.user, {
              direction: 3,
              head_direction: 3,
              size: 'l',
              action: 'wav',
            })
          "
          :alt="session.user.username"
        />
      </NuxtLink>

      <div class="min-w-0 flex-1 self-stretch">
        <h1
          class="font-ubuntu-condensed m-0 truncate text-4xl leading-[1.2] font-normal text-white [text-shadow:0_1px_rgba(0,0,0,0.3)]"
        >
          {{ t("Hey :username!", { username: session.user.username }) }}
        </h1>

        <p class="m-0 mt-1 truncate leading-[1.4] text-[#cfe8f5] italic">
          {{ session.user.motto || t("No motto yet") }}
        </p>

        <ul class="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
          <li
            v-for="currency in currencies"
            :key="currency.name"
            class="flex items-center gap-1.5 bg-black/40 px-2.5 py-1 text-sm leading-[1.4] text-white"
            :title="t(currency.label)"
          >
            <img
              class="[image-rendering:pixelated]"
              :src="`/assets/images/icons/currency/${currency.name}.png`"
              alt=""
            />
            {{ (session.user.balances?.[currency.name] ?? 0).toLocaleString() }}
            <span class="sr-only">{{ t(currency.label) }}</span>
          </li>
        </ul>

        <div class="mt-5 flex flex-wrap gap-3">
          <NuxtLink
            to="/game/nitro"
            class="inline-flex items-center justify-center rounded-[5px] border-2 border-solid border-[#8eda55] bg-[#00813e] px-6 py-3 text-xl leading-[1.2] text-white uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] hover:border-[#b9f373] hover:bg-[#00ab54] hover:text-white active:translate-y-0.5 active:border-[#5abb37] active:bg-[#006743] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)]"
          >
            {{ t("Enter :hotel", { hotel }) }}
          </NuxtLink>

          <button
            v-if="session.bootstrap.clients?.air_enabled"
            type="button"
            class="inline-flex min-h-0 items-center justify-center rounded-[5px] border-2 border-solid border-[#ffea00] bg-[#ffb900] px-5 py-3 text-base leading-[1.2] font-normal text-black uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#fffd70] hover:bg-[#ffd400] hover:text-black hover:brightness-100 active:translate-y-0.5 active:border-[#ffce37] active:bg-[#f89400] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)]"
            @click="appOpen = true"
          >
            {{ t("Play in app") }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
