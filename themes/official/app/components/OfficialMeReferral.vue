<script setup lang="ts">
import AppNotice from "~/components/AppNotice.vue";

const referralInput = useTemplateRef<HTMLInputElement>("referralInput");

const { t, session, busy, error, success, referralLink, claim, copyReferral } =
  useReferrals(referralInput);

const threshold = computed(() => session.user?.referral_threshold ?? 0);

const done = computed(
  () => threshold.value - (session.user?.referrals_needed ?? threshold.value),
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
      <p class="m-0 mb-1.5 flex justify-between text-sm leading-[1.4]">
        <span>{{ t("Friends joined") }}</span>
        <span class="text-white">{{ done }} / {{ threshold }}</span>
      </p>

      <ol
        class="m-0 grid list-none gap-1.5 p-0"
        :style="{
          gridTemplateColumns: `repeat(${Math.max(threshold, 1)}, minmax(0, 1fr))`,
        }"
        :aria-label="t('Friends joined')"
      >
        <li
          v-for="slot in threshold"
          :key="slot"
          class="h-2.5 rounded-[2px]"
          :class="slot <= done ? 'bg-[#ffb900]' : 'bg-[#0e3955]'"
        ></li>
      </ol>
    </div>

    <div>
      <label
        for="official-referral-link"
        class="m-0 mb-1.5 block text-sm leading-[1.4] font-normal text-[#7ecaee]"
      >
        {{ t("Your invite link") }}
      </label>

      <div class="flex items-stretch gap-2">
        <input
          id="official-referral-link"
          ref="referralInput"
          :value="referralLink.replace(/^https?:\/\//, '')"
          :class="officialInput"
          class="h-10! min-w-0 flex-1 truncate py-0!"
          readonly
          @focus="($event.target as HTMLInputElement).select()"
        />

        <button
          type="button"
          :class="officialButton"
          class="flex! h-10! w-auto! shrink-0 items-center justify-center px-4! py-0!"
          :disabled="busy"
          @click="copyReferral"
        >
          {{ t("Copy") }}
        </button>
      </div>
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
