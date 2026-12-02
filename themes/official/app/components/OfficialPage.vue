<script setup lang="ts">
defineProps<{ title?: string }>();

const { tabs } = useOfficialSections();

const route = useRoute();

const { session } = useSession();

const locked = computed(() => !!route.meta.auth && !session.user);

const forgotPage = computed(
  () => route.meta.authKind === "forgot" && !session.user,
);
</script>

<template>
  <div
    class="official-page font-ubuntu flex min-h-screen min-w-[320px] flex-col bg-[#0c3a65] text-base leading-[1.4] text-[#7ecaee] [font-synthesis:weight_style]"
  >
    <div
      class="w-full flex-[1_0_auto] overflow-hidden bg-[linear-gradient(135deg,#15507c,#0c3a65)] bg-fixed bg-no-repeat"
    >
      <slot name="header">
        <OfficialHeaderSmall />
      </slot>

      <slot name="tabs">
        <OfficialTabs v-if="tabs.length > 1" :tabs="tabs" />
      </slot>

      <main class="relative mx-auto my-6 max-w-[1200px] px-3">
        <div
          v-if="locked || forgotPage"
          class="pointer-events-none blur-[3px] select-none"
          aria-hidden="true"
        >
          <div
            class="mb-6 h-10 w-72 max-w-full rounded-[3px] bg-white/25"
          ></div>
          <div class="min-[959px]:flex min-[959px]:gap-6">
            <div class="grid flex-1 gap-4">
              <div class="h-48 rounded-[3px] bg-[#0b6395]"></div>
              <div class="h-24 rounded-[3px] bg-[#0b6395]/80"></div>
              <div class="h-24 rounded-[3px] bg-[#0b6395]/60"></div>
            </div>
            <div class="mt-4 grid gap-4 min-[959px]:mt-0 min-[959px]:w-[304px]">
              <div class="h-36 rounded-[3px] bg-[#0b6395]"></div>
              <div class="h-36 rounded-[3px] bg-[#0b6395]/70"></div>
            </div>
          </div>
        </div>

        <div v-else class="official-page-content">
          <h1
            v-if="title"
            class="font-ubuntu-condensed m-0 mb-[0.6em] text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
          >
            {{ title }}
          </h1>

          <slot />
        </div>
      </main>
    </div>

    <OfficialFooter />

    <OfficialAppModal />

    <OfficialLoginModal v-if="locked" locked />

    <OfficialForgotModal v-if="!session.user" :locked="forgotPage" />
  </div>
</template>
