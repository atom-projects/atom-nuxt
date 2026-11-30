<script setup lang="ts">
definePageMeta({ layout: "default" });

setResponseStatus(404);

const { t } = useLocale();

const { session } = useSession();

useSeoMeta({
  title: () => `${session.bootstrap.hotel_name} - ${t("Page not found")}`,
  robots: "noindex",
});
</script>

<template>
  <OfficialAccountStatus
    circle
    image="/assets/images/angry_frank.png"
    :title="t('Oh bobba! Page not found.')"
  >
    <p class="m-0 leading-[1.4]">
      {{
        t(
          "Frank can't find the page you're looking for. Please check the address or start over from the",
        )
      }}
      <NuxtLink to="/">{{
        t(":hotel front page", { hotel: session.bootstrap.hotel_name })
      }}</NuxtLink>.
    </p>
  </OfficialAccountStatus>
</template>
