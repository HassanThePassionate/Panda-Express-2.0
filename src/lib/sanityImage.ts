import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./sanity.client";

const imageBuilder = createImageUrlBuilder(client);

export function urlFor(source: any) {
  return imageBuilder.image(source);
}
