// Keeps the old page on screen until the next page, its data and its visible
// images are ready, then swaps them in one move. Themes style the states through
// the `data-page-load` attribute on <html>: "leaving" while the old page still
// shows, "arriving" while the new page finishes loading out of sight.
const FREEZE_LIMIT = 600;
const LONGEST = 5000;

const wait = (time: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, time));

export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter();

  const root = document.documentElement;

  let visit = 0;

  let suspended = false;

  let mounted = false;

  let release: (() => void) | undefined;

  let giveUp: ReturnType<typeof setTimeout> | undefined;

  function finish() {
    clearTimeout(giveUp);

    delete root.dataset.pageLoad;

    release?.();

    release = undefined;
  }

  // The browser holds a picture of the old page until `release` runs, then
  // cross-fades to the new one. Past the limit the live page shows again.
  function freeze() {
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return Promise.resolve();
    }

    return new Promise<void>((captured) => {
      const transition = document.startViewTransition(() => {
        captured();

        return new Promise<void>((done) => {
          release = done;

          setTimeout(done, FREEZE_LIMIT);
        });
      });

      root.dataset.pageSwap = "";

      const clear = () => delete root.dataset.pageSwap;

      transition.finished.then(clear, clear);

      transition.ready.catch(() => captured());
    });
  }

  async function reveal(current: number) {
    root.dataset.pageLoad = "arriving";

    await nextTick();

    // Not an animation frame: the browser draws no frames while it holds the picture.
    await wait(0);

    await Promise.race([
      pageWorkDone()
        .then(() => nextTick())
        .then(() => imagesInViewLoaded()),
      wait(LONGEST),
    ]);

    if (current === visit) {
      finish();
    }
  }

  nuxtApp.hook("app:mounted", () => {
    mounted = true;
  });

  router.beforeResolve(async (to, from) => {
    const sameDocument =
      to.fullPath.split("#")[0] === from.fullPath.split("#")[0];

    if (!mounted || sameDocument) {
      return;
    }

    finish();

    visit += 1;

    suspended = false;

    root.dataset.pageLoad = "leaving";

    giveUp = setTimeout(finish, LONGEST * 2);

    await freeze();
  });

  router.afterEach(async (_to, _from, failure) => {
    const current = visit;

    if (failure) {
      finish();

      return;
    }

    await nextTick();

    if (!suspended && root.dataset.pageLoad === "leaving") {
      void reveal(current);
    }
  });

  router.onError(finish);

  nuxtApp.hook("page:start", () => {
    suspended = true;
  });

  nuxtApp.hook("page:finish", () => {
    suspended = false;

    if (root.dataset.pageLoad === "leaving") {
      void reveal(visit);
    }
  });

  nuxtApp.hook("app:error", finish);
});
