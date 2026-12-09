import Link from "next/link";

type AuthCardProps = {
  title: string;
  subtitle?: string;
  footerText?: string;
  footerLinkLabel?: string;
  footerHref?: string;
  children: React.ReactNode;
};

// Every auth page uses this one wrapper.
export const AuthCard = ({
  title,
  subtitle,
  footerText,
  footerLinkLabel,
  footerHref,
  children,
}: AuthCardProps) => (
  <main className="mx-auto w-full max-w-md px-4 py-12">
    <h1 className="text-2xl font-semibold text-ink-900">{title}</h1>
    {subtitle && <p className="mt-1 text-sm text-ink-600">{subtitle}</p>}

    {children}

    {footerText && footerHref && footerLinkLabel && (
      <p className="mt-6 text-center text-sm text-ink-600">
        {footerText}{" "}
        <Link href={footerHref} className="font-medium text-brand-600 underline">
          {footerLinkLabel}
        </Link>
      </p>
    )}
  </main>
);