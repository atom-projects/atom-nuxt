const dictionaries = import.meta.glob<{ default: Record<string, string> }>(
  "../locales/*.json",
);

// Country codes from Cloudflare and browser language codes that differ from the locale file names.
const countryLocales: Record<string, string> = {
  gb: "en",
  us: "en",
  ie: "en",
  au: "en",
  nz: "en",
  ca: "en",
  dk: "da",
  at: "de",
  ch: "de",
  be: "nl",
  pt: "br",
};

const languageLocales: Record<string, string> = {
  sv: "se",
  pt: "br",
  nb: "no",
  nn: "no",
};

function visitorLocale(): string {
  const headers = import.meta.server
    ? useRequestHeaders(["cf-ipcountry", "accept-language"])
    : {};

  const country = headers["cf-ipcountry"]?.toLowerCase();

  if (country) {
    return countryLocales[country] ?? country;
  }

  const language = (
    import.meta.server
      ? headers["accept-language"]?.split(/[,;]/)[0]
      : navigator.language
  )
    ?.slice(0, 2)
    .toLowerCase();

  return language ? (languageLocales[language] ?? language) : "en";
}

export function useLocale() {
  const preference = useCookie<string | undefined>("atom-language", {
    sameSite: "lax",
    maxAge: 31536000,
  });

  const locale = useState("locale", () => preference.value || visitorLocale());

  const messages = useState<Record<string, string>>("translations", () => ({}));

  async function loadLocale(value: string): Promise<boolean> {
    const loader = dictionaries[`../locales/${value}.json`];

    if (!loader) {
      return false;
    }

    messages.value = (await loader()).default;

    locale.value = value;

    return true;
  }

  // Use the visitor's language when the hotel offers it, else English.
  async function startLocale(enabled: string[]): Promise<void> {
    const wanted =
      !enabled.length || enabled.includes(locale.value) ? locale.value : "en";

    if (!(await loadLocale(wanted))) {
      await loadLocale("en");
    }
  }

  async function setLocale(value: string): Promise<void> {
    if (await loadLocale(value)) {
      preference.value = value;
    }
  }

  function t(
    message: string,
    replacements: Record<string, string | number> = {},
  ): string {
    let result = messages.value[message] || message;

    for (const [key, value] of Object.entries(replacements)) {
      result = result.replaceAll(`:${key}`, String(value));
    }

    return result;
  }

  return { locale, setLocale, startLocale, t };
}
