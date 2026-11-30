<script setup lang="ts">
import AppNotice from "~/components/AppNotice.vue";

const referralInput = useTemplateRef<HTMLInputElement>("referralInput");

const { t, session, busy, error, success, referralLink, claim, copyReferral } =
  useReferrals(referralInput);

const threshold = computed(() => session.user?.referral_threshold ?? 0);

const done = computed(
  () => threshold.value - (session.user?.referrals_needed ?? threshold.value),
);

const progress = computed(() =>
  threshold.value
    ? Math.min(100, Math.round((done.value / threshold.value) * 100))
    : 0,
);
</script>

<template>
  <AppNotice :error="error" :success="success" />

  <OfficialBox v-if="session.user" :title="t('Invite friends')">
    <p>
      {{
        t(
          "Invite :count friends to :hotel with your link and get :amount as a thank you.",
          {
            count: threshold,
            hotel: session.bootstrap.hotel_name,
            amount: session.user.referral_reward_amount ?? 0,
          },
        )
      }}
    </p>

    <div>
      <div class="flex justify-between text-sm leading-[1.4]">
        <span>{{ t("Your progress") }}</span>
        <span class="text-white"> {{ done }} / {{ threshold }} </span>
      </div>
      <div
        class="mt-1 h-3 border-2 border-solid border-[#0e3955] bg-[#0e3955]"
        role="progressbar"
        :aria-valuenow="progress"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div
          class="h-full bg-[#ffb900]"
          :style="{ width: `${progress}%` }"
        ></div>
      </div>
    </div>

    <div class="flex gap-2">
      <input
        ref="referralInput"
        :value="referralLink"
        :aria-label="t('Your invitation link')"
        :class="officialInput"
        class="min-w-0 flex-1 text-sm"
        readonly
        @focus="($event.target as HTMLInputElement).select()"
      />
      <button
        type="button"
        :class="officialButton"
        class="w-auto! shrink-0 px-3! py-1.5! text-sm!"
        :disabled="busy"
        @click="copyReferral"
      >
        {{ t("Copy") }}
      </button>
    </div>

    <button
      v-if="session.user.referrals_needed === 0"
      type="button"
      class="block w-full min-h-0 rounded-[5px] border-2 border-solid border-[#8eda55] bg-[#00813e] px-6 py-3 text-base leading-[1.2] font-normal text-white uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#b9f373] hover:bg-[#00ab54] hover:brightness-100 disabled:opacity-40"
      :disabled="busy"
      @click="claim"
    >
      {{ t("Claim your referrals reward!") }}
    </button>
  </OfficialBox>
</template>
