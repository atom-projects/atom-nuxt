import { computed, ref } from "vue";

/** Captcha tokens for one form, and whether every enabled captcha has a token. */
export function useCaptcha() {
  const { session } = useSession();

  const captcha = ref<Record<string, string>>({});

  const captchaSolved = computed(() => {
    const config = session.bootstrap.captcha;

    return (
      (!config?.recaptcha_enabled ||
        Boolean(captcha.value["g-recaptcha-response"])) &&
      (!config?.turnstile_enabled ||
        Boolean(captcha.value["cf-turnstile-response"]))
    );
  });

  return { captcha, captchaSolved };
}
