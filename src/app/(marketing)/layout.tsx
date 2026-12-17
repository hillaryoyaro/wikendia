
import type { ReactNode } from "react";

import { Footer } from "@/components/shared/footer/footer";
import { Navbar } from "@/components/shared/header/navbar/navbar";

type MarketingLayoutProps = {
  children: ReactNode;
};

export default function MarketingLayout({
  children,
}: MarketingLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />

      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}
