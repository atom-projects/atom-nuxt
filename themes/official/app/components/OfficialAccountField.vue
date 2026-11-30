<script setup lang="ts">
defineOptions({ inheritAttrs: false });

defineProps<{ label: string; description?: string }>();

const model = defineModel<string>({ required: true });

const attrs = useAttrs();

const { t } = useLocale();

const id = useId();

const masked = computed(() => attrs.type === "password");

const revealed = ref(false);

const type = computed(() =>
  masked.value && revealed.value ? "text" : String(attrs.type || "text"),
);
</script>

<template>
  <div class="[&>*+*]:mt-3">
    <label
      :for="id"
      class="m-0 block px-[3px] text-base leading-[1.4] font-normal text-white"
    >
      {{ label }}
    </label>

    <p v-if="description" class="m-0 px-[3px] leading-[1.4]">
      {{ description }}
    </p>

    <div class="relative">
      <input
        :id="id"
        v-model="model"
        v-bind="$attrs"
        :type="type"
        :class="[officialInput, { 'pr-[35px]': masked }]"
      />

      <button
        v-if="masked"
        type="button"
        class="official-sprite absolute top-[12px] right-3 block h-[11px] min-h-0 w-[19px] rounded-none border-0 bg-transparent p-0 hover:brightness-100"
        :class="
          revealed
            ? '[--sprite-2x:-198px_-183px] [--sprite:-1216px_-1192px]'
            : '[--sprite-2x:-218px_-183px] [--sprite:-1237px_-1192px]'
        "
        :aria-label="t(revealed ? 'Hide password' : 'Show password')"
        :aria-pressed="revealed"
        @click="revealed = !revealed"
      ></button>
    </div>
  </div>
</template>
