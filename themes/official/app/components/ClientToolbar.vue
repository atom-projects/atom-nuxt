<script setup lang="ts">
defineProps<{
  busy: boolean;
  fullscreen: boolean;
  onlineCount: number;
  flashRequested: boolean;
}>();

const emit = defineEmits<{ reload: []; fullscreen: [] }>();

const { t } = useLocale();

const yellow =
  "border-2 border-solid border-[#ffea00] bg-[#ffb900] text-xs leading-[1.2] font-normal text-black uppercase hover:border-[#fffd70] hover:bg-[#ffd400] hover:text-black hover:brightness-100 active:translate-y-0.5 active:border-[#ffce37] active:bg-[#f89400]";

const square = `${yellow} box-border flex h-[30px] min-h-0 w-[30px] items-center justify-center rounded-none p-0 shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:opacity-40 [&_svg]:size-4`;
</script>

<template>
  <nav
    class="client-toolbar font-ubuntu absolute top-[calc(12px+env(safe-area-inset-top))] left-[calc(12px+env(safe-area-inset-left))] z-10 flex items-start gap-1"
    :aria-label="t('Game controls')"
  >
    <NuxtLink
      to="/user/me"
      :class="yellow"
      class="relative mr-1 ml-[14px] box-border flex h-[30px] items-center rounded-r-[5px] border-l px-1.5 py-0 leading-4 drop-shadow-[-1px_4px_0_rgba(0,0,0,0.3)] before:absolute before:-top-0.5 before:-left-[31px] before:block before:border-[15px] before:border-solid before:border-transparent before:border-r-[#ffea00] before:content-[''] after:absolute after:top-0 after:-left-[26px] after:block after:border-[13px] after:border-solid after:border-transparent after:border-r-[#ffb900] after:content-[''] hover:before:border-r-[#fffd70] hover:after:border-r-[#ffd400] active:drop-shadow-[-1px_2px_0_rgba(0,0,0,0.3)] active:before:border-r-[#ffce37] active:after:border-r-[#f89400]"
      :title="t('Back to website')"
    >
      <span
        class="official-sprite block size-4 [--sprite-2x:-398px_-508px] [--sprite:-489px_-612px]"
        aria-hidden="true"
      ></span>
      <span class="pl-1.5">{{ t("Web") }}</span>
    </NuxtLink>

    <button
      v-if="!flashRequested"
      type="button"
      :class="square"
      class="rounded-l-[5px]"
      :disabled="busy"
      :aria-label="t('Reload client')"
      :title="t('Reload client')"
      @click="emit('reload')"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.75"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
        />
      </svg>
    </button>

    <button
      type="button"
      :class="[square, flashRequested ? 'rounded-[5px]' : 'rounded-r-[5px]']"
      :disabled="busy"
      :aria-pressed="fullscreen"
      :aria-label="t('Toggle fullscreen')"
      :title="t('Toggle fullscreen')"
      @click="emit('fullscreen')"
    >
      <span
        class="official-sprite block h-3.5 w-[15px]"
        :class="
          fullscreen
            ? '[--sprite-2x:-431px_-508px] [--sprite:-524px_-612px]'
            : '[--sprite-2x:-415px_-508px] [--sprite:-507px_-612px]'
        "
        aria-hidden="true"
      ></span>
    </button>

    <span
      :class="yellow"
      class="ml-1 box-border flex h-[30px] cursor-default items-center gap-1.5 rounded-[5px] px-2 py-0 leading-4 shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] hover:border-[#ffea00] hover:bg-[#ffb900] active:translate-y-0 active:border-[#ffea00] active:bg-[#ffb900] [&_svg]:size-4"
      :aria-label="`${onlineCount} ${t('online')}`"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path
          fill-rule="evenodd"
          d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
          clip-rule="evenodd"
        />
      </svg>
      {{ onlineCount }}
    </span>
  </nav>
</template>
