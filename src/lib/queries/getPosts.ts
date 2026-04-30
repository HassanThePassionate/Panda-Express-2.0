import { client } from "@/lib/sanity.client";
import { Post } from "@/lib/types";

export const getPosts = async (): Promise<Post[]> => {
  const posts = await client.fetch(
    `*[_type == "post"] | order(_createdAt desc){
    _id,
    title,
    shortDescription,
    slug,
    _createdAt,
    _updatedAt,
    "publishedAt": coalesce(publishedAt, _createdAt),
    _updatedAt,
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
  }`
  );

  return posts;
};
