<script setup lang="ts">
import AppCaptcha from "~/components/AppCaptcha.vue";
import AppNotice from "~/components/AppNotice.vue";

const props = defineProps<{ locked?: boolean }>();

const { login, forgot, forgotPassword } = useOfficialAppModal();

const { t, form, captcha, busy, error, fields, submit } = useAuthPage(
  () => "login",
  { stay: props.locked },
);

const route = useRoute();

// A locked popup guards a members-only page: closing it leaves the page.
const open = computed({
  get: () => (props.locked && !forgot.value) || login.value,
  set: (value) => {
    if (props.locked && !value) {
      void navigateTo("/");

      return;
    }

    login.value = value;
  },
});

watch(
  () => route.fullPath,
  () => {
    login.value = false;
  },
);

const caption = "mx-auto my-[5px] block text-center text-white";
</script>

<template>
  <AppNotice :error="error" :fields="fields" />

  <OfficialModal v-model="open" :title="t('Login')">
    <div class="mx-auto max-w-[280px] pb-1.5">
      <form class="m-0 flex flex-col gap-0" @submit.prevent="submit">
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

        <button :class="[officialButton, 'my-[5px]']" :disabled="busy">
          {{ t(busy ? "Please wait…" : "Let's go!") }}
        </button>
      </form>

      <a
        href="/forgot-password"
        :class="caption"
        class="text-sm hover:text-white"
        @click.prevent="forgotPassword"
      >
        {{ t("I've forgotten my password") }}
      </a>

      <div
        class="relative mt-3 pt-2.5 text-center before:absolute before:top-0 before:right-3 before:left-3 before:border-t before:border-solid before:border-[#2a9cde] before:content-['']"
      >
        <NuxtLink to="/register" class="text-sm text-white hover:text-white">
          {{ t("Don't have an account? Join for free!") }}
        </NuxtLink>
      </div>
    </div>
  </OfficialModal>
</template>
