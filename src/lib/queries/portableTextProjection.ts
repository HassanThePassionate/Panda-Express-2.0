/**
 * GROQ projection suffix for Portable Text fields.
 * Dereferences inline image assets so `asset.url` is available in the renderer.
 */
export const PORTABLE_TEXT_PROJECTION = `[]{
  ...,
  _type in ["image", "imageWithAlt"] => {
    ...,
    "asset": asset->{
      _id,
      url,
      metadata {
        dimensions {
          width,
          height
        }
      }
    }
  },
  markDefs[]{
    ...,
    _type == "link" => {
      "href": @.href,
      "blank": @.blank
    }
  }
}`;
