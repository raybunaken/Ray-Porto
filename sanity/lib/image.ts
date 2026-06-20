import createImageUrlBuilder from "@sanity/image-url";
import type { Image } from "sanity";
import { dataset, projectId } from "@/sanity/env";

const builder = createImageUrlBuilder({
  dataset,
  projectId
});

export function urlForImage(source: Image) {
  return builder.image(source);
}

