<script setup lang="ts">
import DOMPurify from "isomorphic-dompurify";
import AppCaptcha from "~/components/AppCaptcha.vue";
import AppNotice from "~/components/AppNotice.vue";
import type { Data } from "~/utils/api";
import { ApiError } from "~/utils/api";

const { t } = useLocale();

const { api, request } = useApi();

const { session, refreshUser } = useSession();

const { busy, error, fields, success, run } = usePage();

const form = reactive({ current_password: "", code: "" });

const captcha = ref<Record<string, string>>({});

const twoFactor = ref<Partial<Data<"TwoFactor">>>({});

const passwordRequired = ref(false);

const loaded = ref(false);

const qr = computed(() =>
  DOMPurify.sanitize(twoFactor.value.qr_code || "", {
    USE_PROFILES: { svg: true },
    FORBID_TAGS: ["foreignObject", "style"],
    FORBID_ATTR: ["style"],
  }),
);

async function loadTwoFactor() {
  try {
    twoFactor.value = (await api<Data<"TwoFactor">>("/me/two-factor")).data;

    passwordRequired.value = false;
  } catch (failure) {
    if (failure instanceof ApiError && failure.status === 423) {
      passwordRequired.value = true;
    } else {
      throw failure;
    }
  } finally {
    loaded.value = true;
  }
}

onMounted(() => run(loadTwoFactor));

async function confirmPassword() {
  await run(async () => {
    await request("/user/confirm-password", "POST", {
      password: form.current_password,
    });

    form.current_password = "";

    await loadTwoFactor();
  });
}

async function changeTwoFactor(action: "enable" | "confirm" | "disable") {
  await run(
    async () => {
      const endpoint = "/user/settings/two-factor-authentication";

      if (action === "confirm") {
        await request(`${endpoint}/confirm`, "POST", {
          code: form.code,
          ...captcha.value,
        });

        form.code = "";
      } else {
        await request(endpoint, action === "enable" ? "POST" : "DELETE", {
          current_password: form.current_password,
        });
      }

      form.current_password = "";

      await loadTwoFactor();

      await refreshUser();
    },
    action === "confirm"
      ? "Two-factor authentication is enabled. Keep your recovery codes safe."
      : action === "disable"
        ? "Two-factor authentication is disabled."
        : "",
  );
}

const action = "mt-3 max-w-[339px]";
</script>

<template>
  <AppNotice :error="error" :fields="fields" :success="success" />

  <OfficialAccountMessage
    v-if="passwordRequired"
    icon="exclamation"
    :title="t('Confirm your password')"
  >
    <p class="m-0 leading-[1.4]">
      {{ t("Confirm your password to view your security settings.") }}
    </p>

    <form :class="action" class="m-0 block" @submit.prevent="confirmPassword">
      <OfficialAccountField
        v-model="form.current_password"
        :label="t('Current password')"
        type="password"
        autocomplete="current-password"
        required
      />

      <button :class="[officialButton, 'mt-3']" :disabled="busy">
        {{ t("Confirm password") }}
      </button>
    </form>
  </OfficialAccountMessage>

  <OfficialAccountMessage
    v-else-if="twoFactor.enabled"
    icon="2fa-on"
    :title="t('Two-factor authentication is on')"
  >
    <p class="m-0 leading-[1.4]">
      {{
        t(
          "Your account asks for a code from your authenticator app every time you log in. To turn this off, confirm your password.",
        )
      }}
    </p>

    <form
      :class="action"
      class="m-0 block"
      @submit.prevent="changeTwoFactor('disable')"
    >
      <OfficialAccountField
        v-model="form.current_password"
        :label="t('Current password')"
        type="password"
        autocomplete="current-password"
        required
      />

      <button :class="[officialButton, 'mt-3']" :disabled="busy">
        {{ t("Disable 2FA") }}
      </button>
    </form>
  </OfficialAccountMessage>

  <OfficialAccountMessage
    v-else-if="twoFactor.qr_code"
    icon="2fa-off"
    :title="t('Finish setting up two-factor authentication')"
  >
    <p class="m-0 leading-[1.4]">
      {{
        t(
          "Scan this QR code with your authenticator app. Then enter the code that the app shows.",
        )
      }}
    </p>

    <div class="flex flex-wrap items-start gap-6">
      <div
        class="w-[200px] max-w-full rounded-[3px] bg-white p-3 [&_svg]:block [&_svg]:h-auto [&_svg]:w-full"
        v-html="qr"
      ></div>

      <div class="min-w-0">
        <h3
          class="font-ubuntu-condensed m-0 text-xl leading-[1.2] font-normal text-white uppercase"
        >
          {{ t("Recovery codes") }}
        </h3>

        <ul class="m-0 mt-2 list-none p-0 font-mono text-white">
          <li
            v-for="code in twoFactor.recovery_codes"
            :key="code"
            class="leading-[1.6]"
          >
            {{ code }}
          </li>
        </ul>
      </div>
    </div>

    <p class="m-0 leading-[1.4] text-[#ffea00]">
      {{
        t(
          "Save your recovery codes somewhere safe. If you lose your phone, you need one of these codes to get back into your account.",
        )
      }}
    </p>

    <form
      :class="action"
      class="m-0 block"
      @submit.prevent="changeTwoFactor('confirm')"
    >
      <OfficialAccountField
        v-model="form.code"
        :label="t('Code')"
        :placeholder="t('Code')"
        inputmode="numeric"
        autocomplete="one-time-code"
        required
      />

      <div
        v-if="
          session.bootstrap.captcha?.recaptcha_enabled ||
          session.bootstrap.captcha?.turnstile_enabled
        "
        class="mt-3"
      >
        <AppCaptcha v-model="captcha" :busy="busy" />
      </div>

      <button :class="[officialButton, 'mt-3']" :disabled="busy">
        {{ t("Verify 2FA") }}
      </button>
    </form>
  </OfficialAccountMessage>

  <OfficialAccountMessage
    v-else-if="loaded"
    icon="2fa-off"
    :title="t('Two-factor authentication is off')"
  >
    <p class="m-0 leading-[1.4]">
      {{
        t(
          "Turn it on with an authenticator app such as Google Authenticator. Confirm your password to start.",
        )
      }}
    </p>

    <form
      :class="action"
      class="m-0 block"
      @submit.prevent="changeTwoFactor('enable')"
    >
      <OfficialAccountField
        v-model="form.current_password"
        :label="t('Current password')"
        type="password"
        autocomplete="current-password"
        required
      />

      <button :class="[officialButton, 'mt-3']" :disabled="busy">
        {{ t("Authenticator app") }}
      </button>
    </form>
  </OfficialAccountMessage>
</template>
