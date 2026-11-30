<script setup lang="ts">
import type { Data } from "~/utils/api";

const NuxtLink = resolveComponent("NuxtLink");

const { t, locale } = useLocale();

const { api, safeUrl } = useApi();

const { avatar } = useSession();

const { hotel } = useOfficialBrand();

const { busy, error, run } = usePage();

const dialog = ref<HTMLDialogElement>();

const selected = ref(0);

const { data: result, error: initialError } = await useAsyncData(
  "official-community:photos",
  () => api<Data<"Photo">[]>("/photos"),
);

const photos = computed(() => result.value?.data || []);

const page = computed(() => result.value?.meta?.current_page || 1);

const last = computed(() => result.value?.meta?.last_page || 1);

const current = computed(() => photos.value[selected.value]);

function go(target: number) {
  run(async () => {
    result.value = await api<Data<"Photo">[]>(`/photos?page=${target}`);
  });
}

function open(index: number) {
  selected.value = index;

  dialog.value?.showModal();
}

function step(offset: number) {
  const count = photos.value.length;

  if (count) {
    selected.value = (selected.value + offset + count) % count;
  }
}

function date(value: string | null) {
  return value
    ? new Date(value).toLocaleDateString(locale.value.replace("_", "-"), {
        month: "numeric",
        day: "numeric",
        year: "2-digit",
      })
    : "";
}

function byline(photo: Data<"Photo">) {
  return t("Photo by :user", {
    user: photo.author?.username || t("a hotel member"),
  });
}

const arrow =
  "absolute top-1/2 z-10 -mt-5 grid size-10 min-h-0 place-items-center rounded-full border-2 border-solid border-[#2685bc] bg-[#0e3955]/80 p-0 text-2xl leading-none text-white hover:bg-[#0b6395] hover:brightness-100 disabled:hidden";
</script>

<template>
  <AppNotice :error="error || initialError?.message" />

  <section
    class="relative left-1/2 -mt-6 mb-6 w-screen -translate-x-1/2 bg-[#069] before:absolute before:-bottom-0.5 before:block before:h-0.5 before:w-full before:bg-[linear-gradient(rgba(0,0,0,0.3),transparent)] before:content-['']"
  >
    <div
      class="mx-auto max-w-[1200px] px-3 py-6 min-[767px]:flex min-[767px]:items-center"
    >
      <div
        class="relative hidden h-[240px] w-[174px] shrink-0 min-[767px]:block"
        aria-hidden="true"
      >
        <span
          v-for="(photo, index) in photos.slice(0, 2).reverse()"
          :key="photo.id"
          class="absolute top-6 -left-8 block size-[160px] border-[3px] border-solid border-[#2685bc] bg-[#0b6395] bg-cover bg-center shadow-[0_1px_2px_rgba(0,0,0,0.3)] [image-rendering:pixelated]"
          :class="
            index === photos.slice(0, 2).length - 1
              ? '-rotate-6'
              : 'translate-x-6 translate-y-4 rotate-6'
          "
          :style="{ backgroundImage: `url('${safeUrl(photo.url)}')` }"
        ></span>
      </div>

      <div class="min-[767px]:flex-1">
        <h1
          class="font-ubuntu-condensed relative m-0 border-b border-solid border-[#0c3a65] pb-3 text-4xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)] after:absolute after:-bottom-0.5 after:left-0 after:block after:h-px after:w-full after:bg-[#2a9cde] after:content-['']"
        >
          {{ t("Photos from :hotel", { hotel }) }}
        </h1>

        <p class="m-0 mt-6 leading-[1.4]">
          {{
            t(
              "Have a look at some of the great moments captured by :hotel players around the hotel.",
              { hotel },
            )
          }}
        </p>
      </div>
    </div>
  </section>

  <div
    class="grid grid-cols-1 gap-3 min-[532px]:grid-cols-2 min-[767px]:grid-cols-3 min-[1199px]:grid-cols-4"
    :aria-busy="busy"
  >
    <article
      v-for="(photo, index) in photos"
      :key="photo.id"
      class="mx-auto w-full max-w-[282px] border-[3px] border-solid border-[#2685bc] bg-[#0b6395] shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
    >
      <a
        :href="safeUrl(photo.url)"
        target="_blank"
        rel="noopener"
        class="relative block h-[276px] overflow-hidden bg-[#0e3955]"
        @click.prevent="open(index)"
      >
        <img
          :src="safeUrl(photo.url)"
          :alt="byline(photo)"
          class="size-full object-cover [image-rendering:pixelated]"
          loading="lazy"
        />

        <span
          class="absolute bottom-0 left-0 block w-full bg-black/50 p-1.5 text-sm leading-6 text-white [text-shadow:0_1px_rgba(0,0,0,0.3)]"
        >
          <time :datetime="photo.created_at || undefined">
            {{ date(photo.created_at) }}
          </time>
        </span>
      </a>

      <component
        :is="photo.author ? NuxtLink : 'span'"
        :to="
          photo.author
            ? `/home/${encodeURIComponent(photo.author.username)}`
            : undefined
        "
        class="font-ubuntu-condensed flex items-center gap-3 border-t border-solid border-[#2685bc] bg-[rgb(13,115,173)] px-3 py-1.5 text-base text-white hover:text-white"
      >
        <span
          class="relative my-1.5 block size-[50px] shrink-0 overflow-hidden rounded-full border-2 border-solid border-[#267b91] bg-[#02353c] shadow-[0_1px_0_2px_rgba(0,0,0,0.3)]"
        >
          <img
            v-if="photo.author"
            :src="avatar(photo.author, { headonly: 1 })"
            alt=""
            class="absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 [image-rendering:pixelated]"
          />
        </span>
        <span class="truncate">
          {{ photo.author?.username || t("Unknown") }}
        </span>
      </component>
    </article>
  </div>

  <p v-if="!busy && !photos.length" class="m-0 text-center leading-[1.4]">
    {{ t("No photos have been shared yet.") }}
  </p>

  <OfficialCommunityPager :page="page" :last="last" :busy="busy" @go="go" />

  <dialog
    ref="dialog"
    class="font-ubuntu m-auto w-fit max-w-[calc(100vw-24px)] overflow-visible rounded-[10px] border-[3px] border-solid border-[#2685bc] bg-[#006392] p-0 text-base leading-[1.4] text-[#7ecaee] shadow-[0_1px_2px_rgba(0,0,0,0.3)] backdrop:bg-[#0c3a65]/90"
    :aria-label="t('Hotel photos')"
    @keydown.left.prevent="step(-1)"
    @keydown.right.prevent="step(1)"
    @click="$event.target === dialog && dialog?.close()"
  >
    <h2
      class="font-ubuntu-condensed m-0 truncate rounded-[8px] bg-[#0e3955] px-10 text-center text-2xl leading-[42px] font-normal text-white normal-case [text-shadow:0_1px_#000]"
    >
      {{ current ? byline(current) : t("Hotel photos") }}
    </h2>

    <button
      type="button"
      class="official-sprite absolute top-[11px] right-3 block size-5 min-h-0 rounded-none border-0 bg-transparent p-0 hover:brightness-100 [--sprite-2x:-152px_-508px] [--sprite:-762px_-588px]"
      :aria-label="t('Close')"
      @click="dialog?.close()"
    ></button>

    <div v-if="current" class="relative p-3">
      <button
        type="button"
        :class="arrow"
        class="left-5"
        :aria-label="t('Previous photo')"
        :disabled="photos.length < 2"
        @click="step(-1)"
      >
        ‹
      </button>

      <img
        :src="safeUrl(current.url)"
        :alt="byline(current)"
        class="block max-h-[75vh] max-w-full object-contain [image-rendering:pixelated] min-[532px]:min-w-[320px]"
      />

      <button
        type="button"
        :class="arrow"
        class="right-5"
        :aria-label="t('Next photo')"
        :disabled="photos.length < 2"
        @click="step(1)"
      >
        ›
      </button>
    </div>
  </dialog>
</template>
