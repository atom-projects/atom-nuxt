<script setup lang="ts">
import type { Data } from "~/utils/api";

const props = defineProps<{
  user: Partial<Data<"PublicUser">> | null | undefined;
  wave?: boolean;
}>();

const { avatar } = useSession();

// The waving image is animated; fall back to the still pose if it fails to load.
const still = ref(false);

const source = computed(() =>
  avatar(props.user, {
    direction: 3,
    head_direction: 3,
    ...(props.wave && !still.value ? { action: "wav" } : {}),
  }),
);

watch(
  () => [props.user?.look, props.wave],
  () => {
    still.value = false;
  },
);
</script>

<template>
  <img
    :src="source"
    :alt="user?.username || ''"
    class="max-w-none [image-rendering:pixelated]"
    @error="still = true"
  />
</template>
