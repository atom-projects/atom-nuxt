<script setup lang="ts">
import AppCaptcha from "~/components/AppCaptcha.vue";

const { t } = useLocale();

const { api, request } = useApi();

const { session, refreshUser } = useSession();

const { busy, error, fields, run } = usePage();

const open = ref(false);

const messages = computed(() =>
  [error.value, ...Object.values(fields.value || {}).flat()].filter(
    (message, index, all) => message && all.indexOf(message) === index,
  ),
);

const username = ref("");

const password = ref("");

const captcha = ref<Record<string, string>>({});

async function login() {
  await run(async () => {
    const result = await request<{ two_factor?: boolean }>("/login", "POST", {
      username: username.value,
      password: password.value,
      ...captcha.value,
    });

    password.value = "";

    open.value = false;

    if (result.two_factor) {
      await navigateTo({
        path: "/two-factor-challenge",
        query: { next: "/user/me" },
      });

      return;
    }

    session.bootstrap = (
      await api<typeof session.bootstrap>("/bootstrap")
    ).data;

    await refreshUser();

    if (session.restriction !== "maintenance") {
      await navigateTo("/user/me");
    }
  });
}
</script>

<template>
  <button
    v-if="!session.user"
    type="button"
    class="font-ubuntu-condensed ml-auto inline-block min-h-0 rounded-[3px] border-2 border-solid border-[#267b91] bg-[#02353c] px-3 py-[5px] text-base leading-[1.4] font-normal text-white uppercase shadow-[0_1px_0_2px_rgba(0,0,0,0.3)] hover:text-white hover:brightness-100"
    @click="open = true"
  >
    <span class="relative pl-[23px] leading-[22px]">
      <span
        class="official-sprite absolute top-1/2 left-0 -mt-[8.5px] block size-[17px] [--sprite-2x:-362px_-508px] [--sprite:-451px_-612px]"
        aria-hidden="true"
      ></span>
      {{ t("Staff login") }}
    </span>
  </button>

  <OfficialModal v-model="open" :title="t('Staff login')">
    <div class="mx-auto max-w-[280px] pb-1.5">
      <p class="m-0 mb-3 text-center leading-[1.4]">
        {{
          t("Players online: :online", {
            online: session.bootstrap.online_count,
          })
        }}
      </p>

      <ul
        v-if="messages.length"
        role="alert"
        class="m-0 mb-3 list-none rounded-[3px] bg-[#b00049] p-3 text-white"
      >
        <li v-for="message in messages" :key="message">{{ t(message) }}</li>
      </ul>

      <form class="m-0 flex flex-col gap-0" @submit.prevent="login">
        <input
          v-model="username"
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
          v-model="password"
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
          {{ t(busy ? "Please wait…" : "Login") }}
        </button>
      </form>

      <NuxtLink
        to="/forgot-password"
        class="mx-auto my-[5px] block text-center text-sm text-white hover:text-white"
      >
        {{ t("I've forgotten my password") }}
      </NuxtLink>
    </div>
  </OfficialModal>
</template>
