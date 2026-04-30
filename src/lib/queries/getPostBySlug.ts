import { client } from "@/lib/sanity.client";
import { Post } from "@/lib/types";

export const getPostBySlug = async (slug: string): Promise<Post | null> => {
  const post = await client.fetch(
    `*[_type == "post" && slug.current == $slug][0]{
    _id,
    title,
    shortDescription,
    slug,
    _createdAt,
    _updatedAt,
    "publishedAt": coalesce(publishedAt, _createdAt),
    "author": author->name,
    "mainImage": {
      "asset": mainImage.asset->{
        url
      },
      "alt": mainImage.alt
    },
    categories[]->{
      _id,
      title
    },
    canonicalUrl,
    faqs[]{
      question,
      answer
    },
    embeddedVideo,
    isFeatured,
    ogImage,
    metaTitle,
    metaDescription,
    table[]{
      ...,
      markDefs[]{
        ...,
        _type == "link" => {
          "href": @.href,
          "blank": @.blank
        }
      }
    },
    body,
  }`,
    { slug }
  );

  return post || null;
};
