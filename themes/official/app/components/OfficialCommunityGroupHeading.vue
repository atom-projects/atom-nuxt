<script setup lang="ts">
const props = defineProps<{
  name?: string | null;
  description?: string | null;
  badge?: string | null;
  color?: string | null;
  framed?: boolean;
}>();

const { safeUrl } = useApi();

const { session } = useSession();

const badgeMissing = ref(false);

const badgeImage = ref<HTMLImageElement>();

onMounted(() => {
  const image = badgeImage.value;

  if (image?.complete && !image.naturalWidth) {
    badgeMissing.value = true;
  }
});

watch(
  () => props.badge,
  () => {
    badgeMissing.value = false;
  },
);
</script>

<template>
  <header class="flex items-center gap-3">
    <span
      v-if="badge && !badgeMissing"
      class="grid size-[54px] shrink-0 place-items-center border-solid shadow-[0_1px_0_2px_rgba(0,0,0,0.3)]"
      :class="
        framed
          ? 'border-[3px] border-[#4d3b21] bg-[#f3e6c8] shadow-[2px_3px_0_rgba(0,0,0,0.35)]'
          : 'rounded-full border-2 border-[#267b91]'
      "
      :style="framed ? undefined : { backgroundColor: color || '#02353c' }"
    >
      <img
        ref="badgeImage"
        :src="safeUrl(`${session.bootstrap.assets?.badge || ''}/${badge}.gif`)"
        alt=""
        class="[image-rendering:pixelated]"
        @error="badgeMissing = true"
      />
    </span>

    <div class="min-w-0">
      <h2
        :class="officialCommunityHeading"
        class="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl"
      >
        {{ name }}
        <slot />
      </h2>

      <p v-if="description" class="m-0 text-sm leading-[1.4]">
        {{ description }}
      </p>
    </div>
  </header>
</template>
