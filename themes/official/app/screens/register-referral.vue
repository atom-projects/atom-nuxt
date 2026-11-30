<script setup lang="ts">
import AppCaptcha from "~/components/AppCaptcha.vue";
import AppNotice from "~/components/AppNotice.vue";

definePageMeta({ layout: false, authKind: "register" });

const { t, session, form, captcha, busy, error, fields, submit } = useAuthPage(
  () => "register",
);

const hotel = computed(() => session.bootstrap.hotel_name || "Atom Hotel");

const closed = computed(
  () => session.bootstrap.registration?.enabled === false,
);

useSeoMeta({ title: () => t("Join for free!") });

const { welcome } = useOfficialAppModal();

async function register() {
  welcome.value = true;

  await submit();

  if (error.value || Object.keys(fields.value).length) {
    welcome.value = false;
  }
}

const email = reactive({ local: "", domain: "" });

const domainInput = ref<HTMLInputElement>();

const visible = reactive({ password: false, confirmation: false });

watch(email, ({ local, domain }) => {
  form.mail = domain ? `${local}@${domain}` : local;
});

function splitEmail() {
  const at = email.local.indexOf("@");

  if (at < 0) {
    return;
  }

  email.domain = email.local.slice(at + 1) + email.domain;

  email.local = email.local.slice(0, at);

  domainInput.value?.focus();
}

const fieldset = "m-0 my-3 min-w-0 border-0 px-3 py-0";

const box = "m-0 my-3 min-w-0 rounded-[3px] border-0 bg-[#103960] p-3";

const label =
  "m-0 inline-block px-[3px] text-base leading-[1.4] font-normal text-white";

const text = "m-0 mt-3 px-[3px] leading-[1.4]";

const eye =
  "official-sprite absolute top-[12.1px] right-3 m-0 block h-[11px] min-h-0 w-[19px] cursor-pointer rounded-none border-0 bg-transparent p-0 hover:brightness-100";

const eyeIdle = "[--sprite-2x:-218px_-183px] [--sprite:-1237px_-1192px]";

const eyeActive = "[--sprite-2x:-198px_-183px] [--sprite:-1216px_-1192px]";
</script>

<template>
  <OfficialPage :title="t('Join for free!')">
    <div
      class="pointer-events-none absolute top-0 right-3 hidden h-[465px] w-[546px] bg-[url(/official/art/teaser-registration.png)] [image-rendering:pixelated] min-[959px]:block"
      aria-hidden="true"
    ></div>

    <AppNotice :error="error" :fields="fields" />

    <form
      class="relative m-0 block w-full gap-0 min-[532px]:w-[66%] min-[767px]:w-1/2 min-[959px]:w-[33%]"
      @submit.prevent="register"
    >
      <fieldset v-if="closed" :class="box">
        <p class="m-0 px-[3px] leading-[1.4] text-white">
          {{ t("Registration is currently closed. Please check back soon.") }}
        </p>
      </fieldset>

      <fieldset :class="fieldset">
        <label for="register-username" :class="label">
          {{ t("Username") }}
        </label>

        <p :class="text">
          {{
            t(
              "This is the name other players see. You also use it to log in to :hotel.",
              { hotel },
            )
          }}
        </p>

        <div class="relative mt-3">
          <input
            id="register-username"
            v-model="form.username"
            name="username"
            autocomplete="username"
            autocapitalize="none"
            spellcheck="false"
            :class="officialInput"
            required
          />
        </div>
      </fieldset>

      <fieldset :class="fieldset">
        <label for="register-email" :class="label">{{ t("Email") }}</label>

        <p :class="text">
          {{
            t(
              "You'll need this email address if you ever forget your password. Please use a valid address.",
            )
          }}
        </p>

        <div class="mt-3 flex items-center gap-1.5 px-[3px]">
          <input
            id="register-email"
            v-model="email.local"
            autocomplete="off"
            autocapitalize="none"
            spellcheck="false"
            :class="officialInput"
            class="flex-1"
            :aria-label="t('Email')"
            required
            @input="splitEmail"
          />

          <span class="-mt-1.5 block text-xl leading-7">@</span>

          <div class="relative flex-1">
            <input
              ref="domainInput"
              v-model="email.domain"
              autocomplete="off"
              autocapitalize="none"
              spellcheck="false"
              :class="officialInput"
              :aria-label="t('Email domain')"
              required
            />
          </div>
        </div>

        <input
          :value="form.mail"
          name="mail"
          type="email"
          autocomplete="email"
          tabindex="-1"
          aria-hidden="true"
          class="pointer-events-none absolute top-0 -left-[9999px] size-px opacity-0"
          readonly
        />
      </fieldset>

      <fieldset :class="box">
        <label for="register-password" :class="label">
          {{ t("Password") }}
        </label>

        <p :class="text">
          {{
            t(
              "Use at least 8 characters. Make sure to use a unique and secure password.",
            )
          }}
        </p>

        <div class="relative mt-3">
          <input
            id="register-password"
            v-model="form.password"
            name="password"
            :type="visible.password ? 'text' : 'password'"
            autocomplete="new-password"
            :class="officialInput"
            class="pr-[35px]"
            required
          />

          <button
            type="button"
            :class="[eye, visible.password ? eyeActive : eyeIdle]"
            :aria-label="
              t(visible.password ? 'Hide password' : 'Show password')
            "
            @click="visible.password = !visible.password"
          ></button>
        </div>

        <label
          for="register-password-confirmation"
          :class="label"
          class="mt-[13px]"
        >
          {{ t("Repeat password") }}
        </label>

        <div class="relative mt-3">
          <input
            id="register-password-confirmation"
            v-model="form.password_confirmation"
            name="password_confirmation"
            :type="visible.confirmation ? 'text' : 'password'"
            autocomplete="new-password"
            :class="officialInput"
            class="pr-[35px]"
            required
          />

          <button
            type="button"
            :class="[eye, visible.confirmation ? eyeActive : eyeIdle]"
            :aria-label="
              t(visible.confirmation ? 'Hide password' : 'Show password')
            "
            @click="visible.confirmation = !visible.confirmation"
          ></button>
        </div>
      </fieldset>

      <fieldset
        v-if="session.bootstrap.registration?.requires_beta_code"
        :class="fieldset"
      >
        <label for="register-beta-code" :class="label">
          {{ t("Beta code") }}
        </label>

        <p :class="text">
          {{ t("Enter the beta code you have been provided with") }}
        </p>

        <div class="relative mt-3">
          <input
            id="register-beta-code"
            v-model="form.beta_code"
            name="beta_code"
            :class="officialInput"
            required
          />
        </div>
      </fieldset>

      <fieldset :class="fieldset">
        <label
          class="relative m-0 block gap-0 pr-[3px] pl-[27px] text-base leading-[1.4] font-normal text-[#7ecaee]"
        >
          <input
            v-model="form.terms"
            name="terms"
            type="checkbox"
            class="absolute top-0 left-[3px] m-0 h-[1.4em] w-[13px] appearance-auto accent-auto"
            required
          />
          <span>
            {{ t("I accept the") }}
            <NuxtLink
              to="/help-center/rules"
              target="_blank"
              class="text-white"
            >
              {{ t(":hotel rules", { hotel }) }}</NuxtLink>.
          </span>
        </label>
      </fieldset>

      <p class="m-0 px-3 leading-[1.4]">
        {{ t("Welcome to :hotel! Have fun and", { hotel }) }}
        <NuxtLink to="/help-center" target="_blank" class="px-[3px] text-white">
          {{ t("stay safe") }}</NuxtLink>!
      </p>

      <AppCaptcha v-model="captcha" :busy="busy" class="mt-6" />

      <div class="relative mt-6">
        <button :class="[officialButton, 'mb-3']" :disabled="busy || closed">
          {{ t(busy ? "Please wait…" : "Done! Let's make an avatar!") }}
        </button>
      </div>
    </form>
  </OfficialPage>
</template>
