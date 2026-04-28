import { Helmet } from "react-helmet-async";

interface SchemaMarkupProps {
  schema: object | object[];
  id?: string;
}

/**
 * SchemaMarkup Component
 * Injects JSON-LD structured data into the page head using react-helmet-async
 * 
 * Note: This component is now deprecated. Use the SEO component's schema prop instead.
 * Kept for backward compatibility.
 */
export const SchemaMarkup = ({ schema, id }: SchemaMarkupProps) => {
  const schemas = Array.isArray(schema) ? schema : [schema];

  return (
    <>
      {schemas.map((schemaObj, index) => (
        <Helmet key={id || index}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schemaObj),
            }}
          />
        </Helmet>
      ))}
    </>
  );
};

