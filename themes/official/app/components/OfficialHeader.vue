<script setup lang="ts">
const { t } = useLocale();

const { session } = useSession();

const { safeUrl } = useApi();

const loginOpen = ref(false);

const hotel = computed(() => session.bootstrap.hotel_name || "Atom Hotel");

const logo = computed(
  () => safeUrl(session.bootstrap.assets?.logo) || "/assets/images/logo.png",
);

const heading =
  "m-0 font-ubuntu-condensed font-normal leading-[1.2] text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]";
</script>

<template>
  <header class="flex flex-col bg-[#069] min-[767px]:block">
    <div
      class="relative z-[500] order-2 w-full bg-[#25b8ee] min-[767px]:absolute min-[767px]:order-1 min-[767px]:bg-black/50"
    >
      <div class="mx-auto max-w-[1200px] px-3">
        <div
          class="min-h-[41px] py-12 text-center min-[767px]:flex min-[767px]:max-h-[122px] min-[767px]:justify-end min-[767px]:py-1.5"
        >
          <NuxtLink
            to="/"
            class="mx-auto flex h-[73px] w-[197px] min-w-[203px] items-center justify-center"
          >
            <img :src="logo" :alt="hotel" class="max-h-[73px]" />
          </NuxtLink>

          <h2
            :class="heading"
            class="mx-auto my-6 max-w-[400px] text-center text-[32px] min-[767px]:m-auto"
          >
            {{ t("Make friends & chat with millions in a virtual world") }}
          </h2>

          <NuxtLink
            to="/register"
            class="inline-block max-h-[100px] w-fit max-w-[250px] rounded-[5px] border-2 border-solid border-[#8eda55] bg-[#00813e] px-6 py-3 text-center text-xl leading-[1.2] text-white uppercase shadow-[0_3px_0_1px_rgba(0,0,0,0.3)] hover:border-[#b9f373] hover:bg-[#00ab54] hover:text-white active:translate-y-0.5 active:border-[#5abb37] active:bg-[#006743] active:shadow-[0_1px_0_1px_rgba(0,0,0,0.3)] min-[767px]:flex min-[767px]:items-center min-[767px]:justify-center"
          >
            {{ t("Join for free!") }}
          </NuxtLink>
        </div>
      </div>
    </div>

    <div class="w-full">
      <div
        class="mx-auto flex max-w-[1200px] justify-end min-[767px]:h-[412px]"
      >
        <div
          class="min-h-0 min-[767px]:relative min-[767px]:ml-[calc(100vw/2.17-553px)] min-[767px]:min-h-[513px] min-[767px]:max-w-[1200px] min-[1199px]:mx-auto"
          aria-hidden="true"
        >
          <div
            class="absolute top-[-100px] left-[-100px] hidden h-full w-[849px] bg-[url(/official/habbo/hotel.png)] bg-[position:0_50%] bg-no-repeat [image-rendering:pixelated] min-[767px]:block"
          ></div>
        </div>

        <div
          class="flex w-full items-center justify-end bg-[#00334c] p-2.5 min-[767px]:min-h-[412px] min-[767px]:bg-transparent min-[1199px]:pl-[620px]"
        >
          <div
            class="relative m-auto max-w-[360px] text-center min-[767px]:mx-0 min-[767px]:w-full min-[767px]:mt-[110px] min-[767px]:mb-5 min-[767px]:min-h-[255px] min-[767px]:max-w-[580px] min-[767px]:min-w-[570px] min-[767px]:rounded-[3px] min-[767px]:bg-black/25 min-[767px]:pl-[15px]"
          >
            <button
              type="button"
              class="font-ubuntu-condensed ml-[57vw] inline-block w-[120px] rounded-[3px] border-0 bg-transparent p-0 text-right text-base leading-[17px] font-normal text-white uppercase hover:bg-transparent hover:brightness-100 min-[767px]:hidden"
              :aria-expanded="loginOpen"
              @click="loginOpen = !loginOpen"
            >
              <span
                class="habbo-sprite mr-1.5 inline-block size-[17px] align-middle [--sprite-2x:-362px_-508px] [--sprite:-451px_-612px]"
                aria-hidden="true"
              ></span>
              {{ t("Login") }}
            </button>

            <OfficialLoginForm :open="loginOpen" />
          </div>
        </div>
      </div>
    </div>

    <OfficialNavigation class="order-3" />
  </header>
</template>
