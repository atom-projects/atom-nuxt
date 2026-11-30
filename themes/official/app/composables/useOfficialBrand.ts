export function useOfficialBrand() {
  const { session } = useSession();

  const { safeUrl } = useApi();

  const { officialLogo } = useRuntimeConfig().public;

  const hotel = computed(() => session.bootstrap.hotel_name || "Atom Hotel");

  const logo = computed(
    () =>
      officialLogo ||
      safeUrl(session.bootstrap.assets?.logo) ||
      "/assets/images/logo.png",
  );

  return { hotel, logo };
}
