<script setup lang="ts">
import AppCaptcha from "~/components/AppCaptcha.vue";
import AppNotice from "~/components/AppNotice.vue";

defineProps<{ open: boolean }>();

const { forgotPassword } = useOfficialAppModal();

const { t, form, captcha, busy, error, fields, submit } = useAuthPage(
  () => "login",
);

const caption = "mx-auto my-[5px] block text-center text-white";
</script>

<template>
  <div
    class="mx-auto w-full max-w-[280px] pb-1.5 text-center min-[767px]:flex min-[767px]:max-w-full min-[767px]:items-baseline min-[767px]:justify-center min-[767px]:pb-0 min-[767px]:text-left"
    :class="{ 'max-[766px]:hidden': !open }"
  >
    <AppNotice :error="error" :fields="fields" />

    <div class="min-[767px]:w-[342px]">
      <div :class="caption" class="mt-2.5 min-[767px]:mt-0">
        {{ t("Use your username & password:") }}
      </div>

      <form
        class="relative m-0 flex flex-col items-start gap-0"
        @submit.prevent="submit"
      >
        <input
          v-model="form.username"
          name="username"
          autocomplete="username"
          autocapitalize="none"
          spellcheck="false"
          :placeholder="t('Username')"
          :aria-label="t('Username')"
          :class="[officialInput, 'mb-1.5']"
          required
        />

        <input
          v-model="form.password"
          name="password"
          type="password"
          autocomplete="current-password"
          :placeholder="t('Password')"
          :aria-label="t('Password')"
          :class="[officialInput, 'mb-1.5']"
          required
        />

        <AppCaptcha v-model="captcha" :busy="busy" />

        <button :class="[officialButton, 'mt-0 mb-0.5']" :disabled="busy">
          {{ t(busy ? "Please wait…" : "Let's go!") }}
        </button>
      </form>

      <div class="flex">
        <a
          href="/forgot-password"
          :class="caption"
          class="text-sm hover:text-white min-[767px]:mb-0"
          @click.prevent="forgotPassword"
        >
          {{ t("I've forgotten my password") }}
        </a>
      </div>
    </div>
  </div>
</template>
