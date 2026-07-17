import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ArrowUpRight, Calendar } from "lucide-react";

export default function RecommendedCard() {
  const [isVisible, setIsVisible] = useState(true);
  const dismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleDismiss = () => {
    setIsVisible(false);
    // Re-show after 40 seconds (40,000 ms)
    if (dismissTimer.current) clearTimeout(dismissTimer.current);
    dismissTimer.current = setTimeout(() => {
      setIsVisible(true);
    }, 40000);
  };

  const handleExplore = () => {
    document.getElementById("why-choose")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookVisit = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    return () => {
      if (dismissTimer.current) clearTimeout(dismissTimer.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.92 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-24 sm:bottom-28 md:bottom-6 right-4 sm:right-6 z-[90] 
            w-[280px] max-w-[calc(100vw-2rem)] bg-background/90 border border-primary/20 backdrop-blur-md rounded-2xl p-4
            shadow-[0_20px_50px_rgba(0,0,0,0.8)] popup-no-scrollbar"
        >
          {/* Close button */}
          <button
            onClick={handleDismiss}
            className="absolute top-2.5 right-2.5 text-muted-foreground hover:text-white transition-colors"
            aria-label="Dismiss recommendation"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Recommended badge */}
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-primary/10 border border-primary/30 rounded-full mb-3">
            <Star className="w-3 h-3 text-primary fill-primary animate-pulse" />
            <span className="text-[9px] font-bold text-primary tracking-widest uppercase">RECOMMENDED</span>
          </div>

          <div className="flex gap-3 mb-3">
            {/* Thumbnail */}
            <div className="w-16 h-16 rounded-xl border border-primary/10 overflow-hidden shrink-0 bg-secondary/35">
              <img 
                src="/hero.png" 
                alt="Nidhi Avenue Thumbnail" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center">
              <h4 className="text-white font-serif font-semibold text-sm leading-tight">
                Nidhi Avenue
              </h4>
              <p className="text-[10px] text-muted-foreground mt-1 leading-snug">
                Premium DTCP Approved Venture
              </p>
              <p className="text-[10px] text-primary mt-0.5 font-bold">
                ₹11,999 / sq.yd
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-primary/5">
            <button
              onClick={handleExplore}
              className="py-2 text-[10px] uppercase tracking-wider font-bold border border-primary/20 hover:border-primary/50 text-white hover:text-primary transition-all flex items-center justify-center gap-1 bg-black/45"
            >
              <span>Explore</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
            <button
              onClick={handleBookVisit}
              className="py-2 text-[10px] uppercase tracking-wider font-bold bg-primary hover:bg-primary/90 text-black transition-all flex items-center justify-center gap-1"
            >
              <Calendar className="w-3 h-3" />
              <span>Book Visit</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
