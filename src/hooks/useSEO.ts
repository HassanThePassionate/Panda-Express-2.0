import { useMemo } from "react";
import React from "react";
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
  // Stringify schema for proper memoization comparison
  const schemaString = props.schema 
    ? JSON.stringify(Array.isArray(props.schema) ? props.schema : [props.schema])
    : null;
  
  return useMemo(() => React.createElement(SEO, props), [
    props.title,
    props.description,
    props.keywords,
    props.ogImage,
    schemaString, // Use stringified version for comparison
    props.noindex,
    props.nofollow,
    props.canonical,
    props.ogType,
    props.twitterCard,
    props.twitterSite,
    props.twitterCreator,
  ]);
};

