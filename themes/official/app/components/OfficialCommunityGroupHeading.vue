<script setup lang="ts">
defineProps<{
  name?: string | null;
  description?: string | null;
  badge?: string | null;
  color?: string | null;
}>();

const { safeUrl } = useApi();

const { session } = useSession();
</script>

<template>
  <header class="flex items-center gap-3">
    <span
      class="grid size-[54px] shrink-0 place-items-center rounded-full border-2 border-solid border-[#267b91] shadow-[0_1px_0_2px_rgba(0,0,0,0.3)]"
      :style="{ backgroundColor: color || '#02353c' }"
    >
      <img
        v-if="badge"
        :src="safeUrl(`${session.bootstrap.assets?.badge || ''}/${badge}.gif`)"
        alt=""
        class="[image-rendering:pixelated]"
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
