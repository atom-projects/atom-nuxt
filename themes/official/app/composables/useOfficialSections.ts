type Tab = { label: string; path: string };

type Section = { match: string[]; tabs: (Tab | false)[] };

/** Habbo shows each section's pages in the dark bar under the main navigation. */
export function useOfficialSections() {
  const route = useRoute();

  const { session } = useSession();

  const sections = computed<Section[]>(() => {
    const features = session.bootstrap.features || [];

    const member = !!session.user;

    return [
      {
        match: ["/user/me", "/home/", "/draw-badge", "/logo-generator"],
        tabs: member && [
          { label: "What's new", path: "/user/me" },
          {
            label: "My home",
            path: `/home/${encodeURIComponent(session.user?.username || "")}`,
          },
        ],
      },
      {
        match: ["/community", "/values"],
        tabs: [
          { label: "News", path: "/community/articles" },
          features.includes("camera-photos") && {
            label: "Photos",
            path: "/community/photos",
          },
          { label: "Staff", path: "/community/staff" },
          { label: "Teams", path: "/community/teams" },
          { label: "Team applications", path: "/community/team-applications" },
          {
            label: "Staff applications",
            path: "/community/staff-applications",
          },
          features.includes("rare-values") && {
            label: "Rare values",
            path: "/values",
          },
        ],
      },
      {
        match: ["/shop", "/paypal"],
        tabs: [
          { label: "Shop", path: "/shop" },
          { label: "Purchases", path: "/shop/purchases" },
        ],
      },
      {
        match: ["/help-center"],
        tabs: [
          { label: "Help center", path: "/help-center" },
          { label: "Hotel rules", path: "/help-center/rules" },
          member && { label: "My tickets", path: "/help-center/tickets/all" },
        ],
      },
    ].map((section) => ({ ...section, tabs: section.tabs || [] }));
  });

  const tabs = computed(() => {
    const section = sections.value.find((candidate) =>
      candidate.match.some((prefix) => route.path.startsWith(prefix)),
    );

    return (section?.tabs || []).filter((tab): tab is Tab => !!tab);
  });

  return { tabs };
}
