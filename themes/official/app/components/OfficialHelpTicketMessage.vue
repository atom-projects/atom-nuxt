<script setup lang="ts">
import RichText from "~/components/RichText.vue";
import type { Data } from "~/utils/api";
import { displayDate } from "~/utils/date";

const props = defineProps<{
  author: Data<"PublicUser"> | null;
  content: string;
  createdAt: string | null;
  mine: boolean;
}>();

defineSlots<{ actions?: () => unknown }>();

const { t } = useLocale();

const { avatar } = useSession();

const head = computed(() =>
  avatar(props.author, {
    headonly: 1,
    direction: props.mine ? 2 : 4,
    head_direction: props.mine ? 2 : 4,
  }),
);
</script>

<template>
  <article
    class="flex items-start gap-2"
    :class="{ 'flex-row-reverse': !mine }"
  >
    <div class="flex w-[72px] shrink-0 flex-col items-center">
      <img
        :src="head"
        alt=""
        class="h-[62px] w-[54px] object-none [image-rendering:pixelated]"
      />
      <span
        class="max-w-[72px] truncate text-center text-xs leading-[1.4] text-white"
      >
        {{ author?.username || t("Unknown") }}
      </span>
    </div>

    <div
      class="relative mt-3 min-w-0 flex-1 rounded-[8px] px-4 py-3 text-[#333] shadow-[0_2px_0_rgba(0,0,0,0.3)] min-[767px]:max-w-[85%]"
      :class="mine ? 'bg-white' : 'bg-[#d6ecf7]'"
    >
      <span
        class="absolute top-4 size-0 border-y-[7px] border-y-transparent"
        :class="
          mine
            ? '-left-2 border-r-8 border-r-white'
            : '-right-2 border-l-8 border-l-[#d6ecf7]'
        "
        aria-hidden="true"
      ></span>

      <RichText
        :html="content"
        :class="officialHelpProse"
        class="text-[#333] [&_a]:text-[#0f7dbc]! [&_strong]:text-[#111]!"
      />

      <div
        class="mt-2 flex items-center justify-end gap-3 text-xs leading-[1.4] text-[#777]"
      >
        <time v-if="createdAt" :datetime="createdAt">
          {{ displayDate(createdAt, true) }}
        </time>

        <slot name="actions" />
      </div>
    </div>
  </article>
</template>
