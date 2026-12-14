import { Navbar } from "@/components/shared/header/navbar/navbar";
import { requireUser } from "@/lib/auth/session";

export default async function HostingLayout({ children }: { children: React.ReactNode }) {
  await requireUser();

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}