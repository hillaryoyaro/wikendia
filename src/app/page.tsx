import { PageSection } from "@/components/shared/common/page-section";
import { Navbar } from "@/components/shared/header/navbar/navbar";
import { TravelHero, type HomeSearchParams } from "@/components/shared/home";

type HomePageProps = {
  searchParams: Promise<HomeSearchParams>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const search = await searchParams;

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <main>
        <TravelHero search={search} />

        <PageSection title="Explore stays" subtitle="More than a stay." href="/listings" />
      </main>
    </div>
  );
}