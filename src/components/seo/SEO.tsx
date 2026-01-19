import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const BASE_URL = "https://pandaexpressnutritioncalcu.com";

export interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  noindex?: boolean;
  nofollow?: boolean;
  canonical?: string;
  schema?: object | object[];
  twitterCard?: "summary" | "summary_large_image";
  twitterSite?: string;
  twitterCreator?: string;
}

/**
 * SEO Component using react-helmet-async
 * Handles all meta tags, Open Graph, Twitter Cards, and JSON-LD schema
 */
export const SEO = ({
  title,
  description,
  keywords,
  ogImage = `${BASE_URL}/panda-express-menu.webp`,
  ogType = "website",
  noindex = false,
  nofollow = false,
  canonical,
  schema,
  twitterCard = "summary_large_image",
  twitterSite,
  twitterCreator,
}: SEOProps) => {
  const location = useLocation();
  // Use canonical if provided and not empty, otherwise use location.pathname
  // But ensure we never fallback to homepage for blog posts
  const currentUrl = (canonical && canonical.trim().length > 0) 
    ? canonical 
    : `${BASE_URL}${location.pathname}`;
  const fullTitle = title.includes("Panda Express") 
    ? title 
    : `${title} | Panda Express Nutrition Calculator`;

  // Robots meta content
  const robotsContent = [];
  if (noindex) robotsContent.push("noindex");
  else robotsContent.push("index");
  
  if (nofollow) robotsContent.push("nofollow");
  else {
    robotsContent.push("follow");
    robotsContent.push("max-image-preview:large");
    robotsContent.push("max-snippet:-1");
    robotsContent.push("max-video-preview:-1");
  }

  // Handle schema - can be single object or array
  // Filter out any null/undefined schemas and ensure they're valid
  const schemas = Array.isArray(schema) 
    ? schema.filter((s) => s !== null && s !== undefined && typeof s === 'object')
    : schema && typeof schema === 'object'
    ? [schema]
    : [];

  // Debug: Log schemas in development
  if (import.meta.env.DEV && schemas.length > 0) {
    console.log('📊 SEO Schemas being rendered:', schemas.length, schemas);
  }

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robotsContent.join(", ")} />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Panda Express Nutrition Calculator" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {twitterSite && <meta name="twitter:site" content={twitterSite} />}
      {twitterCreator && <meta name="twitter:creator" content={twitterCreator} />}

      {/* Additional Meta Tags */}
      <meta name="author" content="Panda Express Nutrition Calculator" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Language" content="en-US" />

      {/* JSON-LD Schema Markup - Render each schema as separate script tag */}
      {schemas.length > 0 && schemas.map((schemaObj, index) => {
        try {
          // Validate and stringify schema
          const schemaString = JSON.stringify(schemaObj, null, 0);
          
          // Validate JSON is valid
          JSON.parse(schemaString);
          
          const schemaType = schemaObj['@type'] || 'unknown';
          const schemaId = `schema-${schemaType.toLowerCase()}-${index}`;
          
          // Return script tag with proper attributes for browser extensions
          return (
            <script
              key={schemaId}
              id={schemaId}
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: schemaString,
              }}
            />
          );
        } catch (error) {
          console.error(`❌ Error serializing schema at index ${index}:`, error, schemaObj);
          return null;
        }
      })}
    </Helmet>
  );
};

