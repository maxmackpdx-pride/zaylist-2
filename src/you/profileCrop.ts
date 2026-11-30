// Production avatarCrop.ts and coverCrop.ts use a shared center, scale and crop-to-fill transform.
// Keep the center inside the image at every zoom so the preview and saved file agree at the edges.
export type Crop = { offsetX: number; offsetY: number; scale: number };
export type SourceCrop = Crop & { source: string };
export type PhotoKind = "avatar" | "cover";
export const center: Crop = { offsetX: 0.5, offsetY: 0.5, scale: 1 };
export const frame = { avatar: [512, 512], cover: [1120, 320] } as const;
export function rectangle(
  image: HTMLImageElement,
  kind: PhotoKind,
  crop: Crop,
) {
  const [width, height] = frame[kind];
  const scale =
    Math.max(width / image.naturalWidth, height / image.naturalHeight) *
    crop.scale;
  const w = image.naturalWidth * scale,
    h = image.naturalHeight * scale;
  return {
    w,
    h,
    x: Math.max(width - w, Math.min(0, width / 2 - w * crop.offsetX)),
    y: Math.max(height - h, Math.min(0, height / 2 - h * crop.offsetY)),
  };
}
export function draw(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  kind: PhotoKind,
  crop: Crop,
) {
  [canvas.width, canvas.height] = frame[kind];
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not prepare this photo.");
  const { x, y, w, h } = rectangle(image, kind, crop);
  ctx.drawImage(image, x, y, w, h);
}
export function decode(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("That photo could not be opened."));
    img.src = src;
  });
}
export function compressed(canvas: HTMLCanvasElement, limit = 220000) {
  for (const quality of [0.88, 0.75, 0.62, 0.49, 0.36]) {
    const result = canvas.toDataURL("image/jpeg", quality);
    if (result.length <= limit) return result;
  }
  const reduced = document.createElement("canvas");
  reduced.width = Math.max(1, Math.round(canvas.width * 0.72));
  reduced.height = Math.max(1, Math.round(canvas.height * 0.72));
  const ctx = reduced.getContext("2d");
  if (!ctx) throw new Error("Your browser could not prepare this photo.");
  ctx.drawImage(canvas, 0, 0, reduced.width, reduced.height);
  return compressed(reduced, limit);
}
export async function fileSource(file: File) {
  if (
    !["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)
  )
    throw new Error("Choose a JPG, PNG, GIF or WebP photo.");
  if (file.size > 8 * 1024 * 1024)
    throw new Error("Choose a photo smaller than 8 MB.");
  const url = URL.createObjectURL(file);
  try {
    return normalizedSource(await decode(url));
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function normalizedSource(image: HTMLImageElement) {
  const scale = Math.min(
    1,
    1400 / Math.max(image.naturalWidth, image.naturalHeight),
  );
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not prepare this photo.");
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return compressed(canvas);
}
