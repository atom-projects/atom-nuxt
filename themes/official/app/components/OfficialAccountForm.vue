<script setup lang="ts">
import AppCaptcha from "~/components/AppCaptcha.vue";
import AppNotice from "~/components/AppNotice.vue";
import type { RecordData } from "~/utils/api";

const props = defineProps<{ tab: "account" | "password" }>();

const { t } = useLocale();

const { api } = useApi();

const { session, refreshUser } = useSession();

const { busy, error, fields, success, run } = usePage();

const captcha = ref<Record<string, string>>({});

const form = reactive({
  mail: session.user?.mail || "",
  motto: session.user?.motto || "",
  username: session.user?.username || "",
  current_password: "",
  password: "",
  password_confirmation: "",
});

async function save() {
  await run(async () => {
    if (props.tab === "account") {
      const body: RecordData = {
        mail: form.mail,
        motto: form.motto,
        current_password: form.current_password,
        ...captcha.value,
      };

      if (session.user?.can_change_name) {
        body.username = form.username;
      }

      await api("/me/account", "PUT", body);

      await refreshUser();
    } else {
      await api("/me/password", "PUT", {
        current_password: form.current_password,
        password: form.password,
        password_confirmation: form.password_confirmation,
        ...captcha.value,
      });

      form.password = "";

      form.password_confirmation = "";
    }

    form.current_password = "";
  }, "Your settings have been updated.");
}
</script>

<template>
  <AppNotice :error="error" :fields="fields" :success="success" />

  <form class="m-0 block max-w-[400px]" @submit.prevent="save">
    <template v-if="tab === 'account'">
      <OfficialAccountFieldset>
        <OfficialAccountField
          v-if="session.user?.can_change_name"
          v-model="form.username"
          :label="t('Username')"
          :description="t('Your username is what you and others see in-game.')"
          autocomplete="username"
          required
        />

        <OfficialAccountField
          v-model="form.motto"
          :label="t('Motto')"
          :description="t('Spice up your profile with a nice motto.')"
        />
      </OfficialAccountFieldset>

      <OfficialAccountFieldset box>
        <OfficialAccountField
          v-model="form.mail"
          :label="t('E-mail')"
          :description="
            t(
              'Use an e-mail address you can always open. You need it if you ever lose your password.',
            )
          "
          type="email"
          autocomplete="email"
          required
        />

        <OfficialAccountField
          v-model="form.current_password"
          :label="t('Current password')"
          :description="t('Required to change your e-mail address.')"
          type="password"
          autocomplete="current-password"
        />
      </OfficialAccountFieldset>
    </template>

    <template v-else>
      <OfficialAccountFieldset>
        <OfficialAccountField
          v-model="form.current_password"
          :label="t('Current password')"
          type="password"
          autocomplete="current-password"
          required
        />
      </OfficialAccountFieldset>

      <OfficialAccountFieldset box>
        <OfficialAccountField
          v-model="form.password"
          :label="t('New password')"
          :description="
            t(
              'Choose a strong password you do not use anywhere else, and keep it somewhere safe.',
            )
          "
          type="password"
          autocomplete="new-password"
          required
        />

        <OfficialAccountField
          v-model="form.password_confirmation"
          :label="t('Repeat password')"
          type="password"
          autocomplete="new-password"
          required
        />
      </OfficialAccountFieldset>
    </template>

    <div
      v-if="
        session.bootstrap.captcha?.recaptcha_enabled ||
        session.bootstrap.captcha?.turnstile_enabled
      "
      class="my-3 px-3"
    >
      <AppCaptcha v-model="captcha" :busy="busy" />
    </div>

    <button :class="[officialButton, 'mt-9 ml-auto w-auto!']" :disabled="busy">
      {{ t(tab === "password" ? "Change" : "Save") }}
    </button>
  </form>
</template>
