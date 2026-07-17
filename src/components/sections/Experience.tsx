
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

export default function Experience() {
  const [isOpen, setIsOpen] = useState(false);

  useBodyScrollLock(isOpen);

  return (
    <section id="experience" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">
            Drone Tour
          </h2>

          <h3 className="text-3xl md:text-5xl font-serif text-white">
            Experience <span className="italic text-primary">Nidhi Avenue</span>
          </h3>

          <p className="text-muted-foreground max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Take a virtual bird's-eye view of our premium plotting layout.
            Witness the rapid growth, broad blacktop roads, and premium
            infrastructure.
          </p>
        </div>

        {/* Thumbnail */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          onClick={() => setIsOpen(true)}
          className="relative max-w-5xl mx-auto aspect-video cursor-pointer border border-primary/20 bg-background group overflow-hidden shadow-2xl"
        >
          <img
            src="/dpp.png"
            alt="Nidhi Avenue Drone View Preview"
            className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
          />

          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
            <div className="relative flex items-center justify-center w-20 h-20 sm:w-28 sm:h-28 rounded-full border border-primary/30 bg-black/60 backdrop-blur-sm group-hover:border-primary group-hover:scale-110 transition-all duration-500 shadow-2xl">
              <div className="absolute inset-0 rounded-full border-2 border-primary/40 animate-ping opacity-75"></div>

              <Play className="w-8 h-8 sm:w-12 sm:h-12 text-primary fill-current translate-x-1" />
            </div>
          </div>

          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 px-4 py-2 bg-black/75 border border-primary/20 backdrop-blur-sm">
            <p className="text-xs sm:text-sm font-semibold tracking-widest text-primary uppercase">
              Watch Aerial Video
            </p>
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            {/* Background Click */}
            <div
              className="absolute inset-0"
              onClick={() => setIsOpen(false)}
            />

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-[120]"
            >
              <X className="w-6 h-6" />
            </button>

            {/* YouTube Video */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-5xl aspect-video border border-primary/30 bg-black z-10 shadow-2xl overflow-hidden rounded-lg"
            >
              {/* <iframe
                  className="w-full h-full"
                  // src="https://www.youtube.com/embed/YOUR_YOUTUBE_VIDEO_ID?autoplay=1&rel=0"
                  src="https://youtu.be/pmC2aVle85A?si=DOMAn6KWPfYkzByw"
                  title="Nidhi Avenue Drone Tour"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe> */}
              <iframe
                className="w-full h-full"
                // src="https://www.youtube.com/embed/pmC2aVle85A?si=DOMAn6KWPfYkzByw&autoplay=1&rel=0"
                //  src="https://www.youtube.com/embed/ozkhX19vX6o?si=Pn58d8yksyl5ypn6&autoplay=1&rel=0"
                 src="https://www.youtube.com/embed/V6cicCucaJY?si=YEO76HYzm18Hxk2r&autoplay=1&rel=0"
                title="Nidhi Avenue Drone Tour"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}