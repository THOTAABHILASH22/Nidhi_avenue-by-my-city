import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";
import { Shield, FileCheck, Map, CheckCircle2, Phone, MessageSquare, Award } from "lucide-react";

export default function Hero() {
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const openBookVisitPopup = () => {
    const event = new CustomEvent("open-popup", { detail: { type: 'book-visit' } });
    window.dispatchEvent(event);
  };

  const openRegisterPopup = () => {
    const event = new CustomEvent("open-popup", { detail: { type: 'register' } });
    window.dispatchEvent(event);
  };

  const handleCall = () => {
    window.location.href = "tel:+919876543210";
  };

  const handleDownloadBrochure = () => {
    // Create an anchor to trigger the download or open contact
    const link = document.createElement("a");
    link.href = "/Nidhi_Avenue_Brochure.pdf";
    link.download = "Nidhi_Avenue_Brochure.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background Video / Image */}
      <div className="absolute inset-0 z-0 bg-[#090B0A]">
        {!videoError ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover opacity-60 transition-opacity duration-1000"
          >
            {/* Try local path first */}
            <source src="/drone-video.mp4" type="video/mp4" />
            <source src="/video.mp4" type="video/mp4" />
            {/* High-quality CDN stock video backup for premium experience preview */}
            <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-residential-suburb-structure-41666-large.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/hero.png"
            alt="Nidhi Avenue Luxury Entrance"
            className="w-full h-full object-cover object-center opacity-40 transition-opacity duration-1000"
          />
        )}

        {/* Dark overlay (55% opacity) */}
        <div className="absolute inset-0 bg-black/55 z-[1]"></div>

        {/* Additional gradient layers for luxury depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/95 z-[2]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50 z-[2]"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          {/* Subheading Badge */}
          <div className="inline-block mb-4 px-4 py-1.5 border border-primary/40 rounded-full bg-black/60 backdrop-blur-sm shadow-[0_0_15px_rgba(212,175,55,0.15)]">
            <span className="text-primary text-xs sm:text-sm font-semibold tracking-widest uppercase flex items-center gap-2">
              <Award className="w-4 h-4 text-primary animate-pulse" />
              Premium DTCP Approved Venture
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-white mb-4 leading-none tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            NIDHI <span className="text-primary italic">AVENUE</span>
          </h1>

          <p className="text-sm sm:text-lg md:text-xl text-primary font-sans tracking-[0.2em] uppercase mb-4 font-medium drop-shadow-md">
            Bahadurpet, Alair
          </p>

          <p className="text-lg sm:text-2xl text-foreground/95 font-serif italic mb-8 max-w-2xl mx-auto drop-shadow-md">
            Lay the Foundation for a Secure Future
          </p>

          {/* Pricing Highlight */}
          <div className="bg-black/65 backdrop-blur-md border border-primary/20 p-4 sm:p-6 mb-8 max-w-md w-full shadow-2xl">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Launch Special Price</p>
            <p className="text-3xl sm:text-4xl font-serif text-primary">₹ 11,999<span className="text-sm text-foreground/80 ml-2">/ sq.yd</span></p>
          </div>

          {/* Approval Badges Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 w-full max-w-3xl mb-10">
            {[
              { icon: Shield, label: "DTCP Approved" },
              { icon: FileCheck, label: "TG RERA Approved" },
              { icon: Award, label: "LP No. 0005/ALAI/SWDL/2026", colSpan: true },
              { icon: CheckCircle2, label: "Spot Registration" ,colSpan: true  },
              // { icon: CheckCircle2, label: "Bank Loan. Assistance", colSpan: true },
              { icon: Map, label: "Plot Size start form. 140sqyd-392 sqyd", colSpan: true }
            ].map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <div
                  key={idx}
                  className={`flex flex-col items-center justify-center p-3 border border-primary/15 bg-black/45 backdrop-blur-sm rounded-none hover:border-primary/45 transition-colors duration-300 ${badge.colSpan ? "col-span-2 sm:col-span-1" : ""
                    }`}
                >
                  <Icon className="w-5 h-5 text-primary mb-2 stroke-[1.5]" />
                  <span className="text-[10px] sm:text-xs text-white font-medium text-center tracking-wide leading-tight">
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Button
              size="lg"
              onClick={openBookVisitPopup}
              className="bg-secondary hover:bg-primary text-white hover:text-black px-8 py-6 text-base font-semibold w-full sm:w-60 border border-secondary transition-all hover:scale-105 btn-glow rounded-none uppercase tracking-wider"
            >
              Book Site Visit
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleDownloadBrochure}
              className="border-primary text-primary hover:bg-primary hover:text-black px-8 py-6 text-base font-semibold w-full sm:w-60 transition-all hover:scale-105 rounded-none uppercase tracking-wider bg-black/40 backdrop-blur-sm"
            >
              Download Brochure
            </Button>
          </div>

          {/* Supplementary Action Buttons */}
          <div className="flex gap-6 mt-8">
            <button
              onClick={handleCall}
              className="flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors uppercase tracking-wider font-semibold"
            >
              <Phone className="w-4 h-4 text-primary animate-bounce" />
              Call Now
            </button>
            <span className="text-primary/30">|</span>
            <button
              onClick={openRegisterPopup}
              className="flex items-center md-4 gap-5 text-sm text-foreground/90 hover:text-primary transition-colors uppercase tracking-wider font-semibold"
            >
              <MessageSquare className="w-6 h-5   text-primary" />
              Get Details
            </button>
          </div>
        </motion.div>
      </div>
      
      

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[10px] tracking-widest text-primary uppercase font-bold">.</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
      </motion.div>

  



      
            
        


<div
  className="absolute bottom-0 left-0 w-full z-10 bg-green-900 border-t border-primary/20 backdrop-blur-sm overflow-hidden py-2"
>
  <style>
    {`
      @keyframes marquee {
        0% {
          transform: translateX(0%);
        }
        100% {
          transform: translateX(-50%);
        }
      }
    `}
  </style>

  <div
    style={{
      display: "flex",
      width: "max-content",
      whiteSpace: "nowrap",
      animation: "marquee 30s linear infinite",
    }}
  >
    {/* First Copy */}
    <span className="text-primary text-xs sm:text-sm font-semibold tracking-widest uppercase">
      🏆 ★ DTCP APPROVED &nbsp;&nbsp;&nbsp;&nbsp;
      ★ TG RERA APPROVED &nbsp;&nbsp;&nbsp;&nbsp;
      ★ SPOT REGISTRATION &nbsp;&nbsp;&nbsp;&nbsp;
      ★ 30' FT ROADS &nbsp;&nbsp;&nbsp;&nbsp;
      ★ STREET LIGHTS &nbsp;&nbsp;&nbsp;&nbsp;
      ★ UNDERGROUND DRAINAGE &nbsp;&nbsp;&nbsp;&nbsp;
      ★ GRAND ENTRANCE &nbsp;&nbsp;&nbsp;&nbsp;
      ★ CLEAR TITLE &nbsp;&nbsp;&nbsp;&nbsp;
      ★ 24×7 SECURITY &nbsp;&nbsp;&nbsp;&nbsp;
      ★ WATER CONNECTION &nbsp;&nbsp;&nbsp;&nbsp;
      ★ RESORT CLUBHOUSE &nbsp;&nbsp;&nbsp;&nbsp;
      ★ 3BHK RESORT With 150 MEMBERS OPEN PARTY LAWN &nbsp;&nbsp;&nbsp;&nbsp;
      ★ GATED COMMUNITY &nbsp;&nbsp;&nbsp;&nbsp;
      ★ INDOOR GAMES &nbsp;&nbsp;&nbsp;&nbsp;
      ★ BOX CRICKET &nbsp;&nbsp;&nbsp;&nbsp;
      ★ WALKING TRACK &nbsp;&nbsp;&nbsp;&nbsp;
      ★ SPORTS & PLAY AREA &nbsp;&nbsp;&nbsp;&nbsp;
    </span>

    {/* Second Copy */}
    <span className="text-primary text-xs sm:text-sm font-semibold tracking-widest uppercase">
      🏆 ★ DTCP APPROVED &nbsp;&nbsp;&nbsp;&nbsp;
      ★ TG RERA APPROVED &nbsp;&nbsp;&nbsp;&nbsp;
      ★ SPOT REGISTRATION &nbsp;&nbsp;&nbsp;&nbsp;
      ★ 30' FT ROADS &nbsp;&nbsp;&nbsp;&nbsp;
      ★ STREET LIGHTS &nbsp;&nbsp;&nbsp;&nbsp;
      ★ UNDERGROUND DRAINAGE &nbsp;&nbsp;&nbsp;&nbsp;
      ★ GRAND ENTRANCE &nbsp;&nbsp;&nbsp;&nbsp;
      ★ CLEAR TITLE &nbsp;&nbsp;&nbsp;&nbsp;
      ★ 24×7 SECURITY &nbsp;&nbsp;&nbsp;&nbsp;
      ★ WATER CONNECTION &nbsp;&nbsp;&nbsp;&nbsp;
      ★ RESORT CLUBHOUSE &nbsp;&nbsp;&nbsp;&nbsp;
      ★ 3BHK RESORT &nbsp;&nbsp;&nbsp;&nbsp;
      ★ 150 MEMBERS OPEN PARTY LAWN &nbsp;&nbsp;&nbsp;&nbsp;
      ★ GATED COMMUNITY &nbsp;&nbsp;&nbsp;&nbsp;
      ★ INDOOR GAMES &nbsp;&nbsp;&nbsp;&nbsp;
      ★ BOX CRICKET &nbsp;&nbsp;&nbsp;&nbsp;
      ★ WALKING TRACK &nbsp;&nbsp;&nbsp;&nbsp;
      ★ SPORTS & PLAY AREA &nbsp;&nbsp;&nbsp;&nbsp;
    </span>
  </div>
</div>



    </section>
  );


}
