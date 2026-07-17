import { Phone, MessageCircle, FileText, Calendar, Download } from "lucide-react";

export default function BottomStickyCTA() {
  const handleCall = () => {
    window.location.href = "tel:+919059914445";
  };

  // const handleWhatsApp = () => {
  //   window.open(
  //     "https://wa.me/919876543210?text=Hi,%20I'm%2520interested%2520in%2520Nidhi%2520Avenue%2520plots.%2520Please%2520share%2520brochure%2520and%2520details.",
  //     "_blank"
  //   );
  // };
  const handleWhatsApp = () => {
  const phone = "+919059914445"; // Replace with your WhatsApp number

  const message =
    "Hi, I'm interested in Nidhi Avenue plots. Please share the brochure and complete details.";

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
};

  const handleRegisterInterest = () => {
    const event = new CustomEvent("open-popup", { detail: { type: 'register' } });
    window.dispatchEvent(event);
  };

  const handleBookVisit = () => {
    const event = new CustomEvent("open-popup", { detail: { type: 'book-visit' } });
    window.dispatchEvent(event);
  };

  const handleDownloadBrochure = () => {
    const link = document.createElement("a");
    link.href = "/Nidhi_Avenue_Brochure.pdf";
    link.download = "Nidhi_Avenue_Brochure.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#090B0A]/95 border-t border-primary/20 backdrop-blur-md shadow-[0_-10px_30px_rgba(0,0,0,0.8)] pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-3">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-4 items-center justify-items-stretch">
          {/* Call Now */}
          <button
            onClick={handleCall}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-1 text-center border border-primary/20 bg-background/50 hover:bg-primary hover:text-black transition-all duration-300 text-primary cursor-pointer h-12"
          >
            <Phone className="w-4 h-4 fill-current shrink-0" />
            <span className="text-[9px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
              <span className="hidden md:inline">Call Now</span>
              <span className="md:hidden">Call</span>
            </span>
          </button>

          {/* WhatsApp */}
          <button
            onClick={handleWhatsApp}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-1 text-center border border-primary/20 bg-background/50 hover:bg-[#25D366] hover:text-white transition-all duration-300 text-white/90 cursor-pointer h-12 group"
          >
            <svg className="w-4 h-4 fill-current shrink-0 text-[#25D366] group-hover:text-white" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.714-1.465L0 24zm6.59-4.846c1.6.95 3.197 1.451 4.793 1.451 5.367 0 9.734-4.36 9.737-9.725.001-2.599-1.01-5.043-2.848-6.883C16.485 2.156 14.043.993 11.442.993c-5.372 0-9.737 4.36-9.74 9.727-.001 1.902.501 3.559 1.452 5.168L2.16 21.84l6.093-1.597.394-.289zm10.741-6.166c-.28-.14-1.657-.818-1.913-.912-.256-.094-.443-.14-.63.14-.187.28-.724.912-.888 1.099-.164.188-.328.21-.608.07-.28-.14-1.184-.437-2.257-1.395-.835-.745-1.4-1.664-1.564-1.944-.164-.28-.018-.43.122-.569.126-.124.28-.328.42-.492.14-.164.187-.28.28-.467.094-.188.047-.35-.023-.49-.07-.14-.63-1.517-.863-2.078-.227-.547-.456-.473-.63-.482-.164-.008-.35-.01-.537-.01-.188 0-.492.07-.749.35-.257.28-.981.959-.981 2.338 0 1.38 1.005 2.71 1.145 2.897.14.188 1.979 3.023 4.793 4.234.669.288 1.192.46 1.6.59.673.214 1.285.184 1.768.111.539-.082 1.657-.677 1.89-1.332.233-.655.233-1.216.164-1.332-.07-.116-.256-.187-.537-.327z"/>
            </svg>
            <span className="text-[9px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
              WhatsApp
            </span>
          </button>

          {/* Get Details */}
          <button
            onClick={handleRegisterInterest}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-1 text-center border border-primary/20 bg-background/50 hover:bg-secondary hover:text-white transition-all duration-300 text-primary cursor-pointer h-12"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span className="text-[9px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
              Get Details
            </span>
          </button>

          {/* Book Site Visit */}
          <button
            onClick={handleBookVisit}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-1 text-center bg-primary hover:bg-primary/90 transition-all duration-300 text-black font-bold cursor-pointer h-12 shadow-[0_4px_12px_rgba(212,175,55,0.3)]"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span className="text-[9px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
              <span className="hidden md:inline">Book Site Visit</span>
              <span className="md:hidden">Book Visit</span>
            </span>
          </button>

          {/* Download Brochure */}
          <button
            onClick={handleDownloadBrochure}
            className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-1 text-center border border-primary/20 bg-background/50 hover:bg-primary hover:text-black transition-all duration-300 text-white cursor-pointer h-12"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span className="text-[9px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
              <span className="hidden md:inline">Download Brochure</span>
              <span className="md:hidden">Brochure</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
