<script setup lang="ts">
import AppCaptcha from "~/components/AppCaptcha.vue";
import AppNotice from "~/components/AppNotice.vue";

const props = defineProps<{ locked?: boolean }>();

const { login, forgot } = useOfficialAppModal();

const { t, form, captcha, busy, error, fields, success, submit } = useAuthPage(
  () => "forgot",
);

const route = useRoute();

// On its own page the popup is the page: closing it leaves the page.
const open = computed({
  get: () => props.locked || forgot.value,
  set: (value) => {
    if (props.locked && !value) {
      void navigateTo("/");

      return;
    }

    forgot.value = value;
  },
});

watch(
  () => route.fullPath,
  () => {
    forgot.value = false;
  },
);

watch(success, (message) => {
  if (message) {
    form.mail = "";

    forgot.value = false;
  }
});

function backToLogin() {
  if (props.locked) {
    void navigateTo("/login");

    return;
  }

  forgot.value = false;

  // Pages with their own login form need no popup on top.
  login.value = route.meta.authKind !== "login";
}

const caption = "mx-auto my-[5px] block text-center text-white";
</script>

<template>
  <AppNotice :error="error" :fields="fields" :success="success" />

  <OfficialModal v-model="open" :title="t('Forgot your password?')">
    <div class="mx-auto max-w-[280px] pb-1.5">
      <p class="m-0 mb-3 text-center text-sm leading-[1.4] text-white">
        {{
          t(
            "Enter the e-mail address of your account. We will send you a link to choose a new password.",
          )
        }}
      </p>

      <form class="m-0 flex flex-col gap-0" @submit.prevent="submit">
        <input
          v-model="form.mail"
          name="mail"
          type="email"
          autocomplete="email"
          :placeholder="t('E-mail')"
          :aria-label="t('E-mail')"
          :class="[officialInput, 'mb-1.5']"
          required
        />

        <AppCaptcha v-model="captcha" :busy="busy" />

        <button :class="[officialButton, 'my-[5px]']" :disabled="busy">
          {{ t(busy ? "Please wait…" : "Send link") }}
        </button>
      </form>

      <a
        href="/login"
        :class="caption"
        class="text-sm hover:text-white"
        @click.prevent="backToLogin"
      >
        {{ t("Back to login") }}
      </a>
    </div>
  </OfficialModal>
</template>
