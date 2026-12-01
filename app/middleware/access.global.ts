export default defineNuxtRouteMiddleware(async (to) => {
  const { session, initialize } = useSession();

  const { startLocale } = useLocale();

  if (!session.ready) {
    await initialize().catch(() => {
      throw createError({
        statusCode: 503,
        statusMessage:
          "The hotel is temporarily unavailable. Please try again.",
      });
    });

    await startLocale(
      (session.bootstrap.locales || []).map((language) => language.locale),
    );
  }

  const redirect = accessDestination(to.path, !!to.meta.auth, session);

  // Themes with a login overlay keep guests on the page and ask them to log in there.
  if (redirect === "/login" && useAppConfig().theme.loginOverlay) {
    return;
  }

  if (redirect) {
    // Keep the AIR launcher marker through redirects such as / to /user/me.
    const launcher = to.query.launcher === "air" ? { launcher: "air" } : {};

    return navigateTo(
      redirect === "/login"
        ? { path: redirect, query: { next: to.fullPath } }
        : { path: redirect, query: launcher },
    );
  }
});
