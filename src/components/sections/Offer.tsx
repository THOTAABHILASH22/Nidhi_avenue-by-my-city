import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Offer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Target date set to July 15, 2026 (local time friendly)
    const targetDate = new Date("2026-08-15T18:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        // Fallback rolling timer to maintain active promo feel if target date passes
        const rollingTarget = now + (3 * 24 * 60 * 60 * 1000) + (5 * 60 * 60 * 1000);
        const diff = rollingTarget - now;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const openRegisterPopup = () => {
    const event = new CustomEvent("open-popup", { detail: { type: 'register' } });
    window.dispatchEvent(event);
  };

  return (
    <section id="offer" className="py-24 bg-card relative overflow-hidden border-y border-primary/20">
      <div className="absolute inset-0 bg-primary/5"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block mb-6 px-4 py-1.5 border border-primary/40 text-primary text-sm font-semibold tracking-widest uppercase">
            Lucky Dip Launch Offer
          </span>
          
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">
            Lucky Dip <span className="italic text-primary">Offer</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground font-light mb-10 max-w-2xl mx-auto leading-relaxed">
           
           {/* The first 10 buyers enter the lucky draw.  lucky 3 winners receive FREE Registration. */}
          
🎉 The First 10 Buyers Automatically Enter the Lucky Draw
🏆 Lucky 3 Winners Receive FREE  𝙎𝙋𝙊𝙏- 𝙍𝙀𝙂𝙄𝙎𝙏𝙍𝘼𝙏𝙄𝙊𝙉 🎁 {/* Register or book a visit today to enter our exclusive pre-launch lucky dip! Win assured premium gifts including a complimentary 10-gram gold coin, high plotting discounts, or electronic vouchers. */}
          </p>

          {/* Countdown timer */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto mb-10">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Mins", value: timeLeft.minutes },
              { label: "Secs", value: timeLeft.seconds }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center py-4 px-2 border border-primary/20 bg-background/85 backdrop-blur-sm shadow-xl rounded-none relative overflow-hidden">
                <span className="text-3xl sm:text-4xl font-bold font-serif text-primary tracking-tight">
                  {String(item.value).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-2 font-semibold">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-background/80 border border-primary/30 p-8 md:p-12">
            <p className="text-2xl md:text-3xl font-serif text-white mb-4">
              Pre-Launch Price: <span className="text-primary">₹ 11,999</span> / sq.yd
            </p>
            <p className="text-sm text-muted-foreground mb-8">Offer valid only for first 50 registrations.</p>
            
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-black px-10 py-6 text-base w-full sm:w-auto transition-transform hover:scale-105 rounded-none font-bold uppercase tracking-wider btn-glow"
              onClick={openRegisterPopup}
            >
              Claim Offer Now
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
