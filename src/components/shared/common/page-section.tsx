import Link from "next/link";
import { ChevronRight } from "lucide-react";

type PageSectionProps = {
  title: string;
  subtitle?: string;
  href?: string; // makes the title a link with a chevron
  children?: React.ReactNode;
};

export const PageSection = ({ title, subtitle, href, children }: PageSectionProps) => (
  <section className="px-4 py-8 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <h2 className="text-2xl font-semibold tracking-tight text-ink-900">
        {href ? (
          <Link
            href={href}
            className="group inline-flex items-center gap-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
          >
            {title}
            <ChevronRight
              className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        ) : (
          title
        )}
      </h2>

      {subtitle && <p className="mt-1 text-sm text-ink-600">{subtitle}</p>}

      {children && <div className="mt-4">{children}</div>}
    </div>
  </section>
);