<script setup lang="ts">
const { t } = useLocale();

const { hotel, logo } = useOfficialBrand();

const { session } = useSession();

const { login } = useOfficialAppModal();
</script>

<template>
  <header class="block bg-[#069]">
    <div
      class="relative z-[200] mx-auto flex min-h-[70px] max-w-[1200px] items-center px-3 min-[767px]:py-1.5"
    >
      <NuxtLink to="/" class="flex h-[46px] items-center min-[767px]:h-[73px]">
        <img
          :src="logo"
          :alt="hotel"
          class="max-h-[46px] [image-rendering:pixelated] min-[767px]:max-h-[74px]"
        />
      </NuxtLink>

      <OfficialUserMenu v-if="session.user" />

      <div v-else class="ml-auto">
        <a
          href="/login"
          class="font-ubuntu-condensed inline-block rounded-[3px] border-2 border-solid border-[#267b91] bg-[#02353c] px-3 py-[5px] text-base leading-[1.4] text-white uppercase shadow-[0_1px_0_2px_rgba(0,0,0,0.3)] hover:text-white"
          @click.prevent="login = true"
        >
          <span class="relative pl-[23px] leading-[22px]">
            <span
              class="official-sprite absolute top-1/2 left-0 -mt-[8.5px] block size-[17px] [--sprite-2x:-362px_-508px] [--sprite:-451px_-612px]"
              aria-hidden="true"
            ></span>
            {{ t("Login") }}
          </span>
        </a>
      </div>
    </div>

    <OfficialNavigation />

    <OfficialLoginModal v-if="!session.user && !$route.meta.auth" />
  </header>
</template>
