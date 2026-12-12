import Link from "next/link";

type PageSectionProps = {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  children?: React.ReactNode;
};

export const PageSection = ({
  title,
  subtitle,
  href,
  linkLabel = "View all",
  children,
}: PageSectionProps) => (
  <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-ink-900">{title}</h2>
          {subtitle && <p className="mt-2 text-sm text-ink-600">{subtitle}</p>}
        </div>

        {href && (
          <Link
            href={href}
            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-brand-500 hover:bg-brand-50 sm:inline-flex"
          >
            {linkLabel}
          </Link>
        )}
      </div>

      {children && <div className="mt-8">{children}</div>}
    </div>
  </section>
);