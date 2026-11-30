<script setup lang="ts">
import AppCaptcha from "~/components/AppCaptcha.vue";
import AppNotice from "~/components/AppNotice.vue";

const {
  t,
  kind,
  session,
  form,
  captcha,
  loginAvatar,
  busy,
  error,
  fields,
  success,
  submit,
} = useAuthPage();

const { forgotPassword } = useOfficialAppModal();

const titles: Record<string, string> = {
  login: "Login",
  forgot: "Forgot your password?",
  reset: "Reset your password",
  challenge: "Two-factor authentication",
};

const intros: Record<string, string> = {
  forgot:
    "Enter the e-mail address of your account. We will send you a link to choose a new password.",
  challenge:
    "Your account is protected with two-factor authentication. Enter the code from your authenticator app to finish logging in.",
};

const buttons: Record<string, string> = {
  login: "Let's go!",
  forgot: "Send link",
  reset: "Change",
  challenge: "Verify",
};

useSeoMeta({ title: () => t(titles[kind.value] || "Login") });

const link = "text-white hover:text-white hover:underline";
</script>

<template>
  <h1
    class="font-ubuntu-condensed m-0 mb-3 text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
  >
    {{ t(titles[kind] || "Login") }}
  </h1>

  <AppNotice :error="error" :fields="fields" :success="success" />

  <div
    class="min-[959px]:grid min-[959px]:grid-cols-[minmax(0,1fr)_353px] min-[959px]:items-start min-[959px]:gap-6"
  >
    <section class="mb-6 min-w-0">
      <p v-if="intros[kind]" class="m-0 mb-3 max-w-[560px] leading-[1.4]">
        {{ t(intros[kind]!) }}
      </p>

      <form class="m-0 block max-w-[400px]" @submit.prevent="submit">
        <template v-if="kind === 'login'">
          <OfficialAccountFieldset class="relative pr-[88px]">
            <OfficialAccountField
              v-model="form.username"
              name="username"
              autocomplete="username"
              autocapitalize="none"
              spellcheck="false"
              :label="t('Username')"
              required
            />

            <img
              :src="loginAvatar"
              alt=""
              class="absolute right-3 bottom-0 h-[110px] w-16 object-contain object-bottom [image-rendering:pixelated]"
            />
          </OfficialAccountFieldset>

          <OfficialAccountFieldset box>
            <OfficialAccountField
              v-model="form.password"
              name="password"
              type="password"
              autocomplete="current-password"
              :label="t('Password')"
              required
            />

            <a
              href="/forgot-password"
              class="block px-[3px] text-sm"
              :class="link"
              @click.prevent="forgotPassword"
            >
              {{ t("I've forgotten my password") }}
            </a>
          </OfficialAccountFieldset>
        </template>

        <OfficialAccountFieldset v-else-if="kind === 'forgot'" box>
          <OfficialAccountField
            v-model="form.mail"
            name="mail"
            type="email"
            autocomplete="email"
            :label="t('E-mail')"
            required
          />
        </OfficialAccountFieldset>

        <OfficialAccountFieldset v-else-if="kind === 'reset'" box>
          <OfficialAccountField
            v-model="form.password"
            name="password"
            type="password"
            autocomplete="new-password"
            :label="t('New password')"
            :description="
              t(
                'Choose a strong password you do not use anywhere else, and keep it somewhere safe.',
              )
            "
            required
          />

          <OfficialAccountField
            v-model="form.password_confirmation"
            name="password_confirmation"
            type="password"
            autocomplete="new-password"
            :label="t('Repeat password')"
            required
          />
        </OfficialAccountFieldset>

        <template v-else-if="kind === 'challenge'">
          <OfficialAccountFieldset>
            <OfficialAccountField
              v-model="form.code"
              name="code"
              inputmode="numeric"
              autocomplete="one-time-code"
              :label="t('Code')"
              :description="
                t(
                  'Enter the two-factor authentication code from your authenticator app.',
                )
              "
            />
          </OfficialAccountFieldset>

          <OfficialAccountFieldset box>
            <OfficialAccountField
              v-model="form.recovery_code"
              name="recovery_code"
              autocomplete="off"
              :label="t('Recovery code')"
              :description="
                t(
                  'Enter one of your recovery codes if you cannot access your authenticator app.',
                )
              "
            />
          </OfficialAccountFieldset>
        </template>

        <div v-if="kind !== 'challenge'" class="my-3 px-3 empty:hidden">
          <AppCaptcha v-model="captcha" :busy="busy" />
        </div>

        <div
          class="mt-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
        >
          <NuxtLink
            v-if="kind === 'forgot' || kind === 'reset'"
            to="/login"
            class="px-3"
            :class="link"
          >
            {{ t("Back to login") }}
          </NuxtLink>

          <button :class="[officialButton, 'ml-auto w-auto!']" :disabled="busy">
            {{ t(busy ? "Please wait…" : buttons[kind] || "Login") }}
          </button>
        </div>
      </form>
    </section>

    <OfficialBox v-if="kind === 'login'" :title="t('New here?')">
      {{
        t(
          "Create your avatar, decorate your own room and meet new friends in :hotel. It's free!",
          { hotel: session.bootstrap.hotel_name },
        )
      }}

      <NuxtLink
        to="/register"
        class="mt-3 block font-bold text-white hover:text-white hover:underline"
      >
        {{ t("Don't have an account? Join for free!") }}
      </NuxtLink>
    </OfficialBox>
  </div>
</template>
