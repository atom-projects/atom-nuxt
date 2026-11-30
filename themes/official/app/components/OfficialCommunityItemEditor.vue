<script setup lang="ts">
import type { Data } from "~/utils/api";

defineProps<{ item: Data<"HomeItem"> }>();

const emit = defineEmits<{
  update: [patch: Partial<Data<"HomeItem">>];
  remove: [];
}>();

const { t } = useLocale();

const label = "m-0 grid gap-1 text-sm leading-[1.4] font-normal text-[#7ecaee]";
</script>

<template>
  <section class="w-full rounded-[3px] bg-[#0b6395]">
    <header
      class="flex items-center justify-between gap-3 bg-[#0e3955] px-4 py-2"
    >
      <h3
        class="font-ubuntu-condensed m-0 truncate text-xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ item.definition?.name || t("Selected item") }}
      </h3>

      <button
        type="button"
        class="m-0 min-h-0 shrink-0 rounded-[5px] border-2 border-solid border-[#f37387] bg-[#c0174e] px-3 py-1 text-xs leading-[1.4] font-normal text-white uppercase shadow-[0_2px_0_1px_rgba(0,0,0,0.3)] transition-none hover:border-[#ff9598] hover:bg-[#f9586d] hover:brightness-100 active:translate-y-0.5 active:shadow-none"
        @click="emit('remove')"
      >
        {{ t("Return to inventory") }}
      </button>
    </header>

    <div class="flex flex-wrap items-end gap-4 p-4">
      <label
        class="m-0 flex h-[35px] cursor-pointer items-center gap-2 text-sm leading-[1.4] font-normal text-white"
      >
        <input
          :checked="item.is_reversed"
          type="checkbox"
          class="m-0 size-4 accent-[#00813e]"
          @change="
            emit('update', {
              is_reversed: ($event.target as HTMLInputElement).checked,
            })
          "
        />
        {{ t("Flip image") }}
      </label>

      <label
        v-if="item.definition?.type === 'n'"
        :class="label"
        class="basis-full"
      >
        {{ t("Note text") }}
        <textarea
          :value="item.extra_data"
          maxlength="2000"
          :class="officialInput"
          class="min-h-[96px] resize-y"
          @input="
            emit('update', {
              extra_data: ($event.target as HTMLTextAreaElement).value,
            })
          "
        ></textarea>
      </label>
    </div>
  </section>
</template>
