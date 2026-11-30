let locks = 0;

/** Stops the page behind a popup from scrolling while `active` is true. */
export function useOfficialScrollLock(active: Ref<boolean>) {
  let held = false;

  function set(lock: boolean) {
    if (!import.meta.client || lock === held) {
      return;
    }

    held = lock;

    locks += lock ? 1 : -1;

    document.documentElement.style.overflow = locks > 0 ? "hidden" : "";
  }

  watch(active, set, { immediate: true });

  onBeforeUnmount(() => set(false));
}
