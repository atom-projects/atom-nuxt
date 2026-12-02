const pending = new Set<Promise<unknown>>();

/** Keeps the page loader up until this work is done. */
export function holdPage<T>(work: Promise<T>): Promise<T> {
  pending.add(work);

  const release = () => pending.delete(work);

  work.then(release, release);

  return work;
}

export async function pageWorkDone() {
  while (pending.size) {
    await Promise.allSettled([...pending]);
  }
}

export async function imagesInViewLoaded(root: ParentNode = document) {
  const images = [...root.querySelectorAll("img")].filter(
    (image) =>
      !image.complete &&
      image.getBoundingClientRect().top < window.innerHeight * 1.2,
  );

  await Promise.all(
    images.map(
      (image) =>
        new Promise<void>((resolve) => {
          image.addEventListener("load", () => resolve(), { once: true });

          image.addEventListener("error", () => resolve(), { once: true });
        }),
    ),
  );
}
