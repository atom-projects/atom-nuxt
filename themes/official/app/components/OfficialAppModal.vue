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

const link = "text-white hover:text-white";
</script>

<template>
  <Teleport to="body">
    <AppNotice :error="error" />

    <OfficialModal v-model="open" :title="t('Play with :hotel app', { hotel })">
      <button
        type="button"
        class="-mt-[3px] mb-3 inline-block w-full rounded-[5px] border-2 border-solid border-[#8eda55] bg-[#00813e] p-6 text-center text-xl leading-[1.2] font-normal text-white normal-case shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#b9f373] hover:bg-[#00ab54] hover:brightness-100 active:translate-y-0.5 active:border-[#5abb37] active:bg-[#006743] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:opacity-40"
        :disabled="busy"
        @click="launch"
      >
        <span class="relative float-left pt-6 pl-[50px] leading-[44px]">
          <span
            class="official-sprite absolute top-1/2 left-0 -mt-[22px] block size-11 [--sprite-2x:0_-508px] [--sprite:-1099px_-1016px]"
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
    </OfficialModal>
  </Teleport>
</template>
