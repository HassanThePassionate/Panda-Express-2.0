import { client } from "@/lib/sanity.client";
import { Post } from "@/lib/types";
import { PORTABLE_TEXT_PROJECTION } from "@/lib/queries/portableTextProjection";

export const getPosts = async (): Promise<Post[]> => {
  const posts = await client.fetch(
    `*[_type == "post" && !(_id in path("drafts.**")) && defined(slug.current)] | order(_createdAt desc){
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
    table${PORTABLE_TEXT_PROJECTION},
    body${PORTABLE_TEXT_PROJECTION},
  }`
  );

  return posts;
};
