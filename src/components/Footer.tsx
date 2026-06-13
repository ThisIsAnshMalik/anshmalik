import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-card-border py-6 sm:py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-6">
        <p className="text-sm text-muted">
          © {year} {siteConfig.name}. Built with Next.js & Flutter vibes.
        </p>
        <p className="font-mono text-xs text-muted">
          <span className="text-accent">const</span> passion ={" "}
          <span className="text-foreground">&quot;Flutter&quot;</span>;
        </p>
      </div>
    </footer>
  );
}
