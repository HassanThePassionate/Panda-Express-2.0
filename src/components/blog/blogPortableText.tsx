import type { ReactNode } from "react";
import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import {
  getSanityPortableImageDimensions,
  getSanityPortableImageUrl,
  type SanityPortableImageValue,
} from "@/lib/sanityImageUrl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function generateHeadingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function extractText(children: unknown): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) {
    return children
      .map((child) => {
        if (typeof child === "string") return child;
        if (child && typeof child === "object" && "props" in child) {
          const p = (child as { props?: { text?: string; children?: unknown } })
            .props;
          if (p?.text) return p.text;
          if (p?.children) return extractText(p.children);
        }
        return "";
      })
      .join("");
  }
  return "";
}

function extractTextFromBlock(block: unknown): string {
  if (typeof block === "string") return block;
  if (block === null || block === undefined) return "";
  if (typeof block === "object" && block !== null && "text" in block) {
    return String((block as { text?: string }).text ?? "");
  }
  if (Array.isArray(block)) {
    return block.map((item) => extractTextFromBlock(item)).join("");
  }
  if (typeof block === "object" && block !== null && "children" in block) {
    const ch = (block as { children: unknown }).children;
    if (Array.isArray(ch)) {
      return ch
        .map((child: unknown) => {
          if (typeof child === "string") return child;
          if (child && typeof child === "object" && "text" in child) {
            return String((child as { text?: string }).text ?? "");
          }
          if (child && typeof child === "object" && "children" in child) {
            return extractTextFromBlock(child);
          }
          return "";
        })
        .join("");
    }
  }
  return "";
}

function renderPortableImage(value: SanityPortableImageValue | undefined) {
  const url = getSanityPortableImageUrl(value);
  if (!url) return null;

  const { width, height } = getSanityPortableImageDimensions(value);

  return (
    <div className="my-10 group not-prose">
      <div className="relative rounded-xl overflow-hidden transition-all duration-300">
        <Image
          src={url}
          alt={value?.alt || ""}
          width={width}
          height={height}
          sizes="(max-width: 768px) 100vw, 896px"
          className="w-full h-auto transition-transform duration-500 group-hover:scale-105 m-0"
        />
        {value?.caption && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-white text-sm calculator-font">
              {value.caption}
            </p>
          </div>
        )}
      </div>
      {value?.alt && !value?.caption && (
        <p className="text-sm text-muted-foreground mt-3 text-center calculator-font italic">
          {value.alt}
        </p>
      )}
    </div>
  );
}

function renderTableCell(cell: unknown): ReactNode {
  if (cell === null || cell === undefined) return "";
  if (
    typeof cell === "string" ||
    typeof cell === "number" ||
    typeof cell === "boolean"
  ) {
    return String(cell);
  }
  if (
    typeof cell === "object" &&
    cell !== null &&
    "_type" in cell &&
    "children" in cell
  ) {
    return (
      <PortableText
        value={cell as never}
        components={blogPortableTextComponents}
      />
    );
  }
  if (Array.isArray(cell)) {
    if (
      cell.length > 0 &&
      cell[0] &&
      typeof cell[0] === "object" &&
      "_type" in cell[0]
    ) {
      return (
        <PortableText
          value={cell as never}
          components={blogPortableTextComponents}
        />
      );
    }
    return cell.map((item, idx) => (
      <span key={idx}>{renderTableCell(item)}</span>
    ));
  }
  if (typeof cell === "object" && cell !== null) {
    const o = cell as { text?: string; children?: unknown };
    if (o.text) return o.text;
    if (o.children) return extractTextFromBlock(o.children);
  }
  return extractTextFromBlock(cell) || String(cell);
}

export const blogPortableTextComponents: PortableTextComponents = {
  block: {
    h1: ({ children, ...props }) => {
      const text = extractText(children);
      const id = generateHeadingId(text);
      return (
        <h1
          id={id}
          className="text-4xl md:text-5xl font-bold mt-12 mb-6 pb-3 border-b border-border text-foreground calculator-font scroll-mt-24"
          {...props}
        >
          {children}
        </h1>
      );
    },
    h2: ({ children, ...props }) => {
      const text = extractText(children);
      const id = generateHeadingId(text);
      return (
        <h2
          id={id}
          className="text-3xl md:text-4xl font-bold mt-10 mb-4 pb-2 border-b border-border/50 text-foreground calculator-font scroll-mt-24"
          {...props}
        >
          {children}
        </h2>
      );
    },
    h3: ({ children, ...props }) => {
      const text = extractText(children);
      const id = generateHeadingId(text);
      return (
        <h3
          id={id}
          className="text-2xl md:text-3xl font-semibold mt-8 mb-3 text-foreground calculator-font scroll-mt-24"
          {...props}
        >
          {children}
        </h3>
      );
    },
    h4: ({ children, ...props }) => {
      const text = extractText(children);
      const id = generateHeadingId(text);
      return (
        <h4
          id={id}
          className="text-xl md:text-2xl font-semibold mt-6 mb-2 text-foreground calculator-font scroll-mt-24"
          {...props}
        >
          {children}
        </h4>
      );
    },
    normal: ({ children }) => (
      <p className="text-base md:text-lg text-foreground/90 mb-6 leading-[1.8] calculator-font">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-primary pl-6 pr-4 py-4 my-6 italic bg-primary/5 rounded-r-lg calculator-font">
        {children}
      </blockquote>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-outside ml-6 mb-6 space-y-2 calculator-font text-foreground/90">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-outside ml-6 mb-6 space-y-2 calculator-font text-foreground/90">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-foreground">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target={value?.blank ? "_blank" : undefined}
        rel={value?.blank ? "noopener noreferrer" : undefined}
        className="text-primary hover:text-primary/80 underline underline-offset-2 transition-colors font-medium"
      >
        {children}
      </a>
    ),
    code: ({ children }) => (
      <code className="bg-muted px-2 py-1 rounded text-sm font-mono text-foreground border border-border">
        {children}
      </code>
    ),
  },
  types: {
    image: ({ value }) =>
      renderPortableImage(value as SanityPortableImageValue),
    imageWithAlt: ({ value }) =>
      renderPortableImage(value as SanityPortableImageValue),
    table: ({ value }) => {
      if (!value?.headers || !value?.rows) return null;
      return (
        <div className="my-12 overflow-x-auto">
          <div className="rounded-xl border-2 border-border overflow-hidden shadow-lg bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  {value.headers.map((header: string, idx: number) => (
                    <TableHead
                      key={idx}
                      className="font-semibold text-foreground p-3 text-left"
                    >
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {value.rows.map((row: { cells?: unknown[] }, idx: number) => (
                  <TableRow
                    key={idx}
                    className="hover:bg-muted/30 transition-colors"
                  >
                    {row.cells?.map((cell: unknown, cidx: number) => (
                      <TableCell key={cidx} className="text-foreground/90 p-3">
                        {renderTableCell(cell)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      );
    },
  },
};
