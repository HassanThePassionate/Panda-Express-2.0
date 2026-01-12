import { client } from "@/lib/sanity.client";
import { Category } from "@/lib/types";

export const getCategories = async (): Promise<Category[]> => {
  const categories =
    await client.fetch(`*[_type == "category"] | order(title asc){
    _id,
    title,
  }`);

  return categories;
};
