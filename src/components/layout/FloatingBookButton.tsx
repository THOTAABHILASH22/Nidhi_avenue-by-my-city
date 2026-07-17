import { CalendarCheck } from "lucide-react";

// Floating booking button: desktop -> middle right, mobile -> bottom right.
// Clicking smooth-scrolls to the existing #contact (booking) section.
export default function FloatingBookButton() {
  const handleClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Book Site Visit"
      className="fab-pulse fixed z-40 right-4 sm:right-6 bottom-24 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2
        flex items-center gap-2 rounded-full bg-primary text-secondary
        pl-4 pr-5 py-3 shadow-[0_10px_30px_-8px_rgba(212,175,55,0.6)]
        transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-8px_rgba(212,175,55,0.8)]"
    >
      <CalendarCheck className="w-5 h-5 text-secondary shrink-0" />
      <span className="text-sm font-semibold tracking-wide whitespace-nowrap hidden sm:inline">
        Book Site Visit
      </span>
      <span className="text-sm font-semibold tracking-wide whitespace-nowrap sm:hidden">Book</span>
    </button>
  );
}
