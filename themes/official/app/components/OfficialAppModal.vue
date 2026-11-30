<script setup lang="ts">
import AppNotice from "~/components/AppNotice.vue";

const { t } = useLocale();

const { hotel } = useOfficialBrand();

const { open } = useOfficialAppModal();

const { busy, error, open: launch } = useAirLauncher();

const { officialLauncherDownload } = useRuntimeConfig().public;

function close() {
  open.value = false;
}

function closeOnEscape(event: KeyboardEvent) {
  if (event.key === "Escape") {
    close();
  }
}

onMounted(() => window.addEventListener("keydown", closeOnEscape));

onBeforeUnmount(() => window.removeEventListener("keydown", closeOnEscape));

const link = "text-white hover:text-white";
</script>

<template>
  <Teleport to="body">
    <AppNotice :error="error" />

    <div
      v-if="open"
      class="official-page font-ubuntu fixed inset-0 z-[1050] overflow-auto text-base leading-[1.4] text-[#7ecaee]"
    >
      <div
        class="fixed inset-0 z-[1040] bg-[#0c3a65] opacity-90"
        @click="close"
      ></div>

      <div
        role="dialog"
        aria-modal="true"
        :aria-label="t('Play with :hotel app', { hotel })"
        class="relative z-[1050] h-full w-full min-[767px]:mx-auto min-[767px]:my-[30px] min-[767px]:h-auto min-[767px]:max-w-[500px]"
      >
        <div
          class="relative mx-auto rounded-[10px] border-[3px] border-solid border-[#2685bc] bg-[#006392] pb-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
        >
          <button
            type="button"
            class="habbo-sprite absolute top-[11px] right-3 z-10 block size-5 min-h-0 rounded-none border-0 bg-transparent p-0 hover:brightness-100 [--sprite-2x:-152px_-508px] [--sprite:-762px_-588px]"
            :aria-label="t('Close')"
            @click="close"
          ></button>

          <h3
            class="font-ubuntu-condensed m-0 rounded-[8px] bg-[#0e3955] text-center text-2xl leading-[42px] font-normal text-white normal-case [text-shadow:0_1px_#000]"
          >
            {{ t("Play with :hotel app", { hotel }) }}
          </h3>

          <div
            class="mx-auto mt-6 mb-1.5 flex w-full flex-col items-center justify-center px-3 py-1.5"
          >
            <div class="w-full">
              <button
                type="button"
                class="-mt-[3px] mb-3 inline-block w-full rounded-[5px] border-2 border-solid border-[#8eda55] bg-[#00813e] p-6 text-center text-xl leading-[1.2] font-normal text-white normal-case shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#b9f373] hover:bg-[#00ab54] hover:brightness-100 active:translate-y-0.5 active:border-[#5abb37] active:bg-[#006743] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:opacity-40"
                :disabled="busy"
                @click="launch"
              >
                <span class="relative float-left pt-6 pl-[50px] leading-[44px]">
                  <span
                    class="habbo-sprite absolute top-1/2 left-0 -mt-[22px] block size-11 [--sprite-2x:0_-508px] [--sprite:-1099px_-1016px]"
                    aria-hidden="true"
                  ></span>
                </span>
                <span class="text-center">
                  {{ t(busy ? "Please wait…" : "Launch and log in") }}
                </span>
              </button>

              <p
                v-if="officialLauncherDownload"
                class="m-0 h-[46px] text-center leading-[1.4]"
              >
                <a :href="officialLauncherDownload" class="text-[#7ecaee]">
                  {{ t("Haven't downloaded the :hotel app yet?", { hotel }) }}
                </a>
              </p>

              <div class="mt-3 pb-1.5 text-center">
                <NuxtLink to="/game/nitro" :class="link" @click="close">
                  {{ t("Can't download, try :hotel on web", { hotel }) }}
                </NuxtLink>
              </div>

              <p class="m-0 text-center leading-[1.4]">
                <NuxtLink to="/help-center" :class="link" @click="close">
                  {{ t("Help") }}
                </NuxtLink>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
