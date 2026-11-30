<script setup lang="ts">
import AppCaptcha from "~/components/AppCaptcha.vue";
import AppNotice from "~/components/AppNotice.vue";

defineProps<{ open: boolean }>();

const { t, form, captcha, loginAvatar, busy, error, fields, submit } =
  useAuthPage(() => "login");

const caption = "mx-auto my-[5px] block text-center text-white";

const input =
  "mb-1.5 block min-h-0 w-full rounded-[5px] border-[3px] border-solid border-[#275d8e] bg-[#ccd8df] px-3 py-[5px] text-base leading-[1.2] font-normal text-[#444] shadow-[inset_0_2px_0_0_#9ebecc] placeholder:text-[#888] focus:border-[#0074a6] focus:bg-white focus:outline-none";
</script>

<template>
  <div
    class="mx-auto w-full max-w-[280px] pb-1.5 text-center min-[767px]:flex min-[767px]:max-w-full min-[767px]:items-baseline min-[767px]:justify-center min-[767px]:pb-0 min-[767px]:text-left"
    :class="{ 'max-[766px]:hidden': !open }"
  >
    <AppNotice :error="error" :fields="fields" />

    <div class="hidden min-[767px]:block min-[767px]:w-[270px]">
      <div :class="caption" class="mt-2.5">{{ t("Welcome back!") }}</div>

      <div class="flex h-[197px] flex-col items-center justify-end pr-[18px]">
        <img
          :src="loginAvatar"
          alt=""
          class="max-h-[160px] [image-rendering:pixelated]"
        />

        <NuxtLink
          to="/register"
          class="mt-3 text-sm text-white hover:text-white"
        >
          {{ t("Don't have an account? Join now!") }}
        </NuxtLink>
      </div>
    </div>

    <div class="min-[767px]:w-full min-[767px]:max-w-[256px]">
      <div :class="caption" class="mt-2.5">
        {{ t("Use your username & password:") }}
      </div>

      <form
        class="relative m-0 flex flex-col items-start gap-0 min-[767px]:pr-3"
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
          :class="input"
          required
        />

        <input
          v-model="form.password"
          name="password"
          type="password"
          autocomplete="current-password"
          :placeholder="t('Password')"
          :aria-label="t('Password')"
          :class="input"
          required
        />

        <AppCaptcha v-model="captcha" :busy="busy" />

        <button
          class="mt-0 mb-0.5 block w-full rounded-[5px] border-2 border-solid border-[#2a9cde] bg-[#0f7dbc] px-6 py-3 text-base leading-[1.2] font-normal text-white uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#53bdf9] hover:bg-[#2a9cde] hover:brightness-100 active:translate-y-0.5 active:border-[#1e7b9e] active:bg-[#084d74] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] disabled:opacity-40"
          :disabled="busy"
        >
          {{ t(busy ? "Please wait…" : "Let's go!") }}
        </button>
      </form>

      <div class="flex">
        <NuxtLink
          to="/forgot-password"
          :class="caption"
          class="text-sm hover:text-white"
        >
          {{ t("I've forgotten my password") }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
