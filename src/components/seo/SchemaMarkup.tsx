import { useEffect } from "react";

interface SchemaMarkupProps {
  schema: object | object[];
  id?: string;
}

/**
 * SchemaMarkup Component
 * Injects JSON-LD structured data into the page head
 */
export const SchemaMarkup = ({ schema, id = "schema-markup" }: SchemaMarkupProps) => {
  useEffect(() => {
    // Remove existing schema with this ID if it exists
    const existing = document.getElementById(id);
    if (existing) {
      existing.remove();
    }

    // Create new script element
    const script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    // Cleanup on unmount
    return () => {
      const scriptToRemove = document.getElementById(id);
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [schema, id]);

  return null;
};

