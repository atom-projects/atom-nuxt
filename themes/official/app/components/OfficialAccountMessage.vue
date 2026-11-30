<script setup lang="ts">
type Icon = "check" | "x" | "exclamation" | "2fa-on" | "2fa-off";

defineProps<{ icon: Icon; title: string }>();

const icons: Record<Icon, string> = {
  check:
    "top-[11.5px] left-[14px] h-[27px] w-[22px] [--sprite:-1191px_-1016px] [--sprite-2x:-209px_-461px]",
  x: "top-[11.5px] left-3 h-[27px] w-[25px] [--sprite:-990px_-786px] [--sprite-2x:-485px_-415px]",
  exclamation:
    "top-[2.5px] left-5 h-[45px] w-[10px] [--sprite:-1200px_-594px] [--sprite-2x:-495px_-316px]",
  "2fa-on":
    "-top-[3px] -left-px h-[56px] w-[52px] [--sprite:-586px_-1016px] [--sprite-2x:-106px_-131px]",
  "2fa-off":
    "-top-[3px] -left-px h-[56px] w-[52px] [--sprite:-532px_-1016px] [--sprite-2x:-106px_-74px]",
};
</script>

<template>
  <section
    class="mb-6 overflow-hidden rounded-[3px] bg-[#103960] px-3 py-6 min-[532px]:px-6"
  >
    <div class="relative min-h-[50px] pl-[62px] min-[532px]:pl-[74px]">
      <span
        class="absolute top-0 left-0 block size-[50px] rounded-full bg-white shadow-[0_3px_0_1px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      ></span>

      <span
        class="official-sprite absolute block"
        :class="icons[icon]"
        aria-hidden="true"
      ></span>

      <h2
        class="font-ubuntu-condensed m-0 mb-3 text-2xl leading-[1.2] font-normal text-white uppercase [text-shadow:0_1px_rgba(0,0,0,0.3)]"
      >
        {{ title }}
      </h2>

      <div class="[&_a]:text-white [&>*+*]:mt-3">
        <slot />
      </div>
    </div>
  </section>
</template>
