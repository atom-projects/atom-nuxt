<script setup lang="ts">
import type { NuxtError } from "#app";

defineProps<{ error: NuxtError }>();

const { t } = useLocale();
</script>

<template>
  <main class="mx-auto grid w-full max-w-7xl gap-4 p-6">
    <h1>
      {{
        error.statusCode === 404
          ? t("Page not found")
          : t("The hotel is temporarily unavailable")
      }}
    </h1>

    <p>
      {{
        error.statusCode === 404
          ? t("We could not find the page you were looking for.")
          : t("Please try again in a moment.")
      }}
    </p>

    <button @click="clearError({ redirect: '/' })">{{ t("Back home") }}</button>
  </main>
</template>
