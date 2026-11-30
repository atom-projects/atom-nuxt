/** Space between letters and the width of a space. Letters of the official font overlap, like the font's own renderer draws them. */
export function logoSpacing(font: string): { gap: number; space: number } {
  return font === "official" ? { gap: -14, space: 38 } : { gap: 2, space: 15 };
}

export async function renderLogo(
  letters: string[],
  font: string,
): Promise<HTMLCanvasElement> {
  const images = await Promise.all(
    letters.map(
      (letter) =>
        new Promise<HTMLImageElement | null>((resolve, reject) => {
          if (letter === " ") {
            resolve(null);

            return;
          }

          const image = new Image();

          image.onload = () => resolve(image);

          image.onerror = () =>
            reject(new Error("A logo letter could not be loaded."));

          image.src = `/assets/images/logo-generator/${font}/${letter}.png`;
        }),
    ),
  );

  const canvas = document.createElement("canvas");

  const { gap, space } = logoSpacing(font);

  canvas.width = Math.max(
    1,
    images.reduce((sum, image) => sum + (image?.width || space), 0) +
      Math.max(0, images.length - 1) * gap,
  );

  canvas.height = Math.max(1, ...images.map((image) => image?.height || 0));

  const context = canvas.getContext("2d");

  let left = 0;

  for (const image of images) {
    if (image) {
      context?.drawImage(image, left, canvas.height - image.height);
    }

    left += (image?.width || space) + gap;
  }

  return canvas;
}
