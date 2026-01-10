import { SEO, SEOProps } from "@/components/seo/SEO";

/**
 * SEO Hook - Returns SEO component for use in pages
 * Now uses react-helmet-async instead of manual DOM manipulation
 * 
 * @example
 * const seo = useSEO({
 *   title: "Page Title",
 *   description: "Page description",
 *   schema: getWebPageSchema(...)
 * });
 * 
 * return (
 *   <>
 *     {seo}
 *     <YourPageContent />
 *   </>
 * );
 */
export const useSEO = (props: SEOProps) => {
  return <SEO {...props} />;
};

