import Navbar from "../components/Navbar";
import BookingWizard from "../components/BookingWizard";

export default function ReservarPage() {
  return (
    <main className="min-h-dvh bg-[#fbf9f4]">
      <Navbar />
      <div className="pt-28 pb-20 px-6">
        <BookingWizard />
      </div>
    </main>
  );
}
