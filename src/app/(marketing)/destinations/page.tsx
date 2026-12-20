
import BookingSearch from "@/features/reservations/components/booking-search";

export default function DestinationPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-[#17362D]">
        Find your stay
      </h1>

      <p className="mb-8 text-[#64736B]">
        Choose your travel dates and the number of guests.
      </p>

      <BookingSearch />
    </main>
  );
}
