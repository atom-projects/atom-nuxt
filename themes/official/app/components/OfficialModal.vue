<script setup lang="ts">
defineProps<{ title: string }>();

const open = defineModel<boolean>({ required: true });

const { t } = useLocale();

useOfficialScrollLock(open);

function close() {
  open.value = false;
}

function closeOnEscape(event: KeyboardEvent) {
  if (event.key === "Escape") {
    close();
  }
}

onMounted(() => window.addEventListener("keydown", closeOnEscape));

onBeforeUnmount(() => window.removeEventListener("keydown", closeOnEscape));
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="official-page font-ubuntu fixed inset-0 z-[1050] overflow-auto text-base leading-[1.4] text-[#7ecaee]"
    >
      <div
        class="fixed inset-0 z-[1040] bg-[#0c3a65]/60 backdrop-blur-[3px]"
        @click="close"
      ></div>

      <div
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        class="relative z-[1050] h-full w-full min-[767px]:mx-auto min-[767px]:my-[30px] min-[767px]:h-auto min-[767px]:max-w-[500px]"
      >
        <div
          class="relative mx-auto rounded-[10px] border-[3px] border-solid border-[#2685bc] bg-[#006392] pb-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
        >
          <button
            type="button"
            class="official-sprite absolute top-[11px] right-3 z-10 block size-5 min-h-0 rounded-none border-0 bg-transparent p-0 hover:brightness-100 [--sprite-2x:-152px_-508px] [--sprite:-762px_-588px]"
            :aria-label="t('Close')"
            @click="close"
          ></button>

          <h3
            class="font-ubuntu-condensed m-0 rounded-[8px] bg-[#0e3955] px-10 text-center text-2xl leading-[42px] font-normal text-white normal-case [text-shadow:0_1px_#000]"
          >
            {{ title }}
          </h3>

          <div
            class="mx-auto mt-6 mb-1.5 flex w-full flex-col items-center justify-center px-3 py-1.5"
          >
            <div class="w-full">
              <slot />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
