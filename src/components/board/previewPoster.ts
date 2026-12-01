import files from "./poster-assets.json";

// Small local copies of the public flyers used in the review catalogue.
export function previewPoster(url: string | null) {
  const file = url && files[url];
  return file ? import.meta.env.BASE_URL + "board-posters/" + file : null;
}
