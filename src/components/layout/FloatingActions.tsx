import { useState } from "react";
import { Phone, MessageCircle, Mail, Calendar, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useThrottledScroll } from "@/hooks/use-throttled-scroll";

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useThrottledScroll(() => {
    setShowScrollTop((prev) => {
      const next = window.scrollY > 400;
      return prev === next ? prev : next;
    });
  });

  const handleWhatsApp = () => {
    // window.open(
    //   "https://wa.me/919059914445?text=Hi,%20I'm%2520interested%2520in%2520Nidhi%2520Avenue%2520plots.%2520Please%2520share%2520brochure%2520and%2520details.",
    //   "_blank"
    // );
  //   const phone = "919059914445";
  //   const message = "Hi, I'm interested in Nidhi Avenue plots. Please share the brochure and details.";

  //   window.open(
  //     `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
  //     "_blank"
  //   );
  // };
  const phone = "+919059914445";
const message =
  "Hi, I'm interested in Nidhi Avenue plots. Please share the brochure and details.";

window.open(
  `https://api.whatsapp.com/send?phone=${phone.replace("+", "")}&text=${encodeURIComponent(message)}`,
  "_blank"
);
  };

  const handleCall = () => {
    window.location.href = "tel:+919059914445";
  };

  const handleEmail = () => {
    window.location.href = "mailto:info@mycityinfra.com?subject=Enquiry%20for%20Nidhi%20Avenue%20Plots";
  };

  const handleBookVisit = () => {
    const event = new CustomEvent("open-popup", { detail: { type: 'book-visit' } });
    window.dispatchEvent(event);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 pointer-events-none">
      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        aria-label="Contact on WhatsApp"
        className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1DA851] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-110 hover:-translate-x-1 pointer-events-auto"
      >
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.465L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.793 1.451 5.367 0 9.734-4.36 9.737-9.725.001-2.599-1.01-5.043-2.848-6.883C16.485 2.156 14.043.993 11.442.993c-5.372 0-9.737 4.36-9.74 9.727-.001 1.902.501 3.559 1.452 5.168L2.16 21.84l6.093-1.597.394-.289zm10.741-6.166c-.28-.14-1.657-.818-1.913-.912-.256-.094-.443-.14-.63.14-.187.28-.724.912-.888 1.099-.164.188-.328.21-.608.07-.28-.14-1.184-.437-2.257-1.395-.835-.745-1.4-1.664-1.564-1.944-.164-.28-.018-.43.122-.569.126-.124.28-.328.42-.492.14-.164.187-.28.28-.467.094-.188.047-.35-.023-.49-.07-.14-.63-1.517-.863-2.078-.227-.547-.456-.473-.63-.482-.164-.008-.35-.01-.537-.01-.188 0-.492.07-.749.35-.257.28-.981.959-.981 2.338 0 1.38 1.005 2.71 1.145 2.897.14.188 1.979 3.023 4.793 4.234.669.288 1.192.46 1.6.59.673.214 1.285.184 1.768.111.539-.082 1.657-.677 1.89-1.332.233-.655.233-1.216.164-1.332-.07-.116-.256-.187-.537-.327z" />
        </svg>
      </button>

      {/* Call Button */}
      <button
        onClick={handleCall}
        aria-label="Call Sales Office"
        className="w-11 h-11 rounded-full bg-[#D4AF37] hover:bg-[#c29c2d] text-black flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-110 hover:-translate-x-1 pointer-events-auto"
      >
        <Phone className="w-5 h-5 fill-current" />
      </button>

      {/* Email Button */}
      <button
        onClick={handleEmail}
        aria-label="Email Inquiry"
        className="w-11 h-11 rounded-full bg-[#1B4332] hover:bg-[#122e22] text-white border border-primary/20 flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-110 hover:-translate-x-1 pointer-events-auto"
      >
        <Mail className="w-5 h-5" />
      </button>

      {/* Book Visit Button */}
      <button
        onClick={handleBookVisit}
        aria-label="Book Tour"
        className="w-11 h-11 rounded-full bg-black/85 hover:bg-primary hover:text-black border border-primary/40 text-primary flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-110 hover:-translate-x-1 pointer-events-auto"
      >
        <Calendar className="w-5 h-5" />
      </button>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={handleScrollTop}
          aria-label="Scroll to Top"
          className="w-11 h-11 rounded-full bg-card hover:bg-secondary text-primary border border-primary/20 flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-110 hover:-translate-x-1 pointer-events-auto"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
