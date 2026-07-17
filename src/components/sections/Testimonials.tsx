import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rajesh Kumar",
      role: "IT Professional",
      text: "The development quality is unmatched in the Alair region. The clear titles and DTCP approval gave me the confidence to invest here for my family's future."
    },
    {
      name: "Priya Reddy",
      role: "Business Owner",
      text: "I was looking for a premium plotting venture and Nidhi Avenue exceeded expectations. The 30ft wide roads and underground facilities are exactly what modern communities need."
    },
    {
      name: "Srinivas Rao",
      role: "NRI Investor",
      text: "The proximity to the highway and Yadagirigutta makes this a golden investment. The management team was incredibly transparent throughout the process."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto rotation every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Happy Clients Reviews</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-white">Trust Earned Through <span className="italic text-primary">Excellence</span></h3>
        </div>

        <div className="relative min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full text-center px-4 md:px-12"
            >
              <div className="flex justify-center gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-white font-serif italic leading-relaxed mb-8">
                "{reviews[activeIndex].text}"
              </p>
              <div>
                <p className="text-lg font-serif text-white font-medium">{reviews[activeIndex].name}</p>
                <p className="text-primary text-xs uppercase tracking-widest mt-1 font-semibold">{reviews[activeIndex].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-primary/20 bg-background/50 hover:bg-primary hover:text-black transition-all flex items-center justify-center text-primary z-10 cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-primary/20 bg-background/50 hover:bg-primary hover:text-black transition-all flex items-center justify-center text-primary z-10 cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-12">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === idx ? "bg-primary w-6" : "bg-primary/25 hover:bg-primary/50"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
