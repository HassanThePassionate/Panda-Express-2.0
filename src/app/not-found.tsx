import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function GlobalNotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center gap-4 px-4 py-16">
        <h1 className="text-3xl font-bold calculator-font">404 — Page not found</h1>
        <p className="text-muted-foreground text-center max-w-md calculator-font">
          The link may be broken or the page may have been removed.
        </p>
        <Button asChild>
          <Link href="/">Back to home</Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
}
