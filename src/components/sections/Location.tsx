// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { MapPin, Navigation, Map, Compass } from "lucide-react";

// export default function Location() {
//   const locations = [
//     { name: "Hyderabad–Warangal Highway (NH-163)", distance: "400 m", desc: "Direct connectivity to the growth corridor", x: 65, y: 40 },
//     { name: "Regional Ring Road (RRR)", distance: "Very Close", desc: "Future growth catalyst route corridor", x: 80, y: 48 },
//     { name: "Alair Railway Station & Town", distance: "5 km / 15 min", desc: "Convenient rail & road linkage, 15 min drive", x: 30, y: 35 },
//     { name: "Bhongir Town & Railway Station", distance: "15 min", desc: "Commercial hub and district headquarter access", x: 25, y: 60 },
//     { name: "Yadadri Temple", distance: "20 min", desc: "World-class spiritual destination", x: 45, y: 20 },
//     { name: "Jeedikal Ramalayam Temple", distance: "5 min", desc: "Famous historical spiritual temple", x: 55, y: 15 },
//     { name: "Kolanupaka Jain Mandir", distance: "15 min", desc: "Famous heritage spiritual destination", x: 35, y: 25 },
//     { name: "Kallem Textile Park", distance: "5 km", desc: "Upcoming industrial employment zone", x: 75, y: 65 },
//     { name: "Jangaon District Head Quarters", distance: "12 km", desc: "Major district hub", x: 85, y: 35 },
//     { name: "Bhongir Dist Head Quarters", distance: "20 km", desc: "District administrative center", x: 22, y: 52 },
//     { name: "Bhongir Fort", distance: "20 km", desc: "Popular tourist destination and heritage site", x: 20, y: 68 },
//     { name: "Government IT-Companies Corridor", distance: "Along Hwy", desc: "Announced industrial & IT parks on Highway", x: 60, y: 80 },
//     { name: "Municipal 6th Ward", distance: "In Site", desc: "Venture falls under the Alair municipality", x: 45, y: 55 }
//   ];

//   const [activeIndex, setActiveIndex] = useState(0);
//   const [activeTab, setActiveTab] = useState<'strategic' | 'google'>('strategic');

//   // Auto rotation every 4 seconds
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setActiveIndex((prev) => (prev === locations.length - 1 ? 0 : prev + 1));
//     }, 4000);
//     return () => clearInterval(timer);
//   }, [locations.length]);

//   return (
//     <section id="location" className="py-24 bg-background relative overflow-hidden border-t border-primary/20">
//       <style dangerouslySetInnerHTML={{__html: `
//         @keyframes dash_pulse_567 {
//           to {
//             stroke-dashoffset: -20;
//           }
//         }
//         .custom-scrollbar::-webkit-scrollbar {
//           width: 5px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-track {
//           background: transparent;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb {
//           background: rgba(212, 175, 55, 0.2);
//           border-radius: 4px;
//         }
//         .custom-scrollbar::-webkit-scrollbar-thumb:hover {
//           background: rgba(212, 175, 55, 0.4);
//         }
//       `}} />
      
//       {/* Background glow */}
//       <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-secondary/15 blur-[140px] rounded-full pointer-events-none"></div>

//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
//         <div className="text-center mb-16">
//           <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Connectivity Map</h2>
//           <h3 className="text-3xl md:text-5xl font-serif text-white">
//             At the Center of <span className="italic text-primary">Opportunity</span>
//           </h3>
//           <p className="text-muted-foreground max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
//             Nidhi Avenue sits at Bahadurpet, Alair, alongside the fast-developing Hyderabad-Warangal NH-163 corridor, promising exceptional appreciation.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
//           {/* Left Side: Scrollable Vertical Location Cards List */}
//           <div className="lg:col-span-6 flex flex-col gap-4 max-h-[580px] overflow-y-auto pr-3 custom-scrollbar">
//             {locations.map((loc, idx) => {
//               const isActive = activeIndex === idx;
//               return (
//                 <button
//                   key={idx}
//                   onClick={() => setActiveIndex(idx)}
//                   className={`p-5 border text-left transition-all duration-300 flex flex-col justify-between cursor-pointer w-full shrink-0 rounded-none ${
//                     isActive 
//                       ? "border-primary bg-primary/5 shadow-[0_0_15px_rgba(212,175,55,0.15)] animate-pulse-subtle" 
//                       : "border-primary/10 bg-card hover:border-primary/30 hover:bg-secondary/20"
//                   }`}
//                 >
//                   <div className="w-full">
//                     <div className="flex items-start gap-2.5 mb-2 w-full justify-between">
//                       <div className="flex items-start gap-2.5">
//                         <MapPin className={`w-5 h-5 shrink-0 stroke-[1.8] mt-0.5 transition-colors ${
//                           isActive ? "text-primary" : "text-primary/70"
//                         }`} />
//                         <h4 className={`text-sm sm:text-base font-serif leading-tight font-medium transition-colors ${
//                           isActive ? "text-primary" : "text-white"
//                         }`}>
//                           {loc.name}
//                         </h4>
//                       </div>
//                       <span className="text-xs font-serif text-primary font-bold flex items-center gap-1 shrink-0 bg-secondary/20 px-2 py-0.5 border border-primary/10">
//                         <Navigation className="w-3 h-3 rotate-45 text-primary" />
//                         {loc.distance}
//                       </span>
//                     </div>
//                     <p className="text-xs text-muted-foreground leading-relaxed pl-7">
//                       {loc.desc}
//                     </p>
//                   </div>
//                 </button>
//               );
//             })}
//           </div>

//           {/* Right Side: Interactive Route Map */}
//           <div className="lg:col-span-6 flex flex-col justify-between h-full">
//             <div className="relative border border-primary/20 bg-card w-full flex-1 min-h-[450px] shadow-2xl flex flex-col justify-between overflow-hidden">
//               {/* Tab Selector */}
//               <div className="flex border-b border-primary/10 bg-[#101311] z-20">
//                 <button
//                   onClick={() => setActiveTab('strategic')}
//                   className={`flex-1 py-3.5 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${
//                     activeTab === 'strategic'
//                       ? 'border-primary text-primary bg-primary/5'
//                       : 'border-transparent text-muted-foreground hover:text-white'
//                   }`}
//                 >
//                   <Compass className="w-4 h-4" />
//                   Strategic Network Map
//                 </button>
//                 <button
//                   onClick={() => setActiveTab('google')}
//                   className={`flex-1 py-3.5 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${
//                     activeTab === 'google'
//                       ? 'border-primary text-primary bg-primary/5'
//                       : 'border-transparent text-muted-foreground hover:text-white'
//                   }`}
//                 >
//                   <Map className="w-4 h-4" />
//                   Google Maps
//                 </button>
//               </div>

//               {/* Map Contents */}
//               <div className="relative flex-1 bg-[#090B0A] min-h-[380px] flex items-center justify-center">
//                 {activeTab === 'google' ? (
//                   <iframe
//                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15215.823908865768!2d79.0308!3d17.6397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcd4fdff79b9087%3A0xe9dbb5f9037a3f4e!2sAlair%2C%20Telangana%20508101!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
//                     className="w-full h-full absolute inset-0 border-none grayscale-[60%] invert-[90%] contrast-[110%] opacity-85 hover:grayscale-0 hover:invert-0 hover:opacity-100 transition-all duration-700"
//                     allowFullScreen={true}
//                     loading="lazy"
//                     title="Nidhi Avenue Interactive Location Map"
//                   ></iframe>
//                 ) : (
//                   /* Custom Interactive Network Map */
//                   <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
//                     {/* Grid background lines */}
//                     <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:30px_30px]"></div>
                    
//                     {/* Compass radial lines */}
//                     <div className="absolute w-[350px] h-[350px] rounded-full border border-primary/5 flex items-center justify-center">
//                       <div className="w-[200px] h-[200px] rounded-full border border-primary/5 flex items-center justify-center">
//                         <div className="w-[80px] h-[80px] rounded-full border border-primary/5"></div>
//                       </div>
//                     </div>

//                     {/* Network connectivity lines */}
//                     <svg className="absolute inset-0 w-full h-full pointer-events-none">
//                       {locations.map((loc, idx) => (
//                         <line
//                           key={idx}
//                           x1="50%"
//                           y1="50%"
//                           x2={`${loc.x}%`}
//                           y2={`${loc.y}%`}
//                           className={`stroke-[1.5] transition-all duration-700 ${
//                             activeIndex === idx 
//                               ? "stroke-primary opacity-60 [stroke-dasharray:4] [animation:dash_pulse_567_1.5s_infinite_linear]" 
//                               : "stroke-primary/10 opacity-30"
//                           }`}
//                           style={{
//                             animation: activeIndex === idx ? 'dash_pulse_567 1.5s infinite linear' : 'none'
//                           }}
//                         />
//                       ))}
//                     </svg>

//                     {/* Central Site Node: Nidhi Avenue */}
//                     <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
//                       <div className="relative w-7 h-7 flex items-center justify-center">
//                         <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>
//                         <div className="w-3.5 h-3.5 bg-primary rounded-full border border-black shadow-[0_0_15px_rgba(212,175,55,1)]"></div>
//                       </div>
//                       <span className="text-[10px] uppercase tracking-widest text-primary font-bold bg-[#101311] border border-primary/20 px-2 py-0.5 mt-1 whitespace-nowrap shadow-md">
//                         Nidhi Avenue
//                       </span>
//                     </div>

//                     {/* Outer Nodes */}
//                     {locations.map((loc, idx) => {
//                       const isActive = activeIndex === idx;
//                       return (
//                         <button
//                           key={idx}
//                           onClick={() => setActiveIndex(idx)}
//                           style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
//                           className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/node cursor-pointer z-10"
//                         >
//                           <div className="relative flex items-center justify-center w-5 h-5">
//                             {isActive && (
//                               <div className="absolute -inset-2 rounded-full border border-primary bg-primary/15 animate-pulse"></div>
//                             )}
//                             <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
//                               isActive 
//                                 ? "bg-primary scale-125 shadow-[0_0_8px_rgba(212,175,55,1)]" 
//                                 : "bg-muted-foreground/60 group-hover/node:bg-white"
//                             }`}></div>
//                           </div>
                          
//                           {/* Label (only shows if active or hovered) */}
//                           <span className={`text-[9px] font-sans tracking-wide px-1.5 py-0.5 rounded border mt-1 whitespace-nowrap transition-all duration-300 ${
//                             isActive 
//                               ? "bg-primary border-primary text-black font-bold opacity-100 scale-105" 
//                               : "bg-[#101311]/85 border-primary/10 text-muted-foreground opacity-50 group-hover/node:opacity-100"
//                           }`}>
//                             {loc.name.split(" ")[0]}
//                           </span>
//                         </button>
//                       );
//                     })}

//                     {/* Dynamic floating HUD active detail overlay */}
//                     <AnimatePresence mode="wait">
//                       <motion.div
//                         key={activeIndex}
//                         initial={{ opacity: 0, y: 15 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -15 }}
//                         className="absolute bottom-4 left-4 right-4 bg-[#101311]/90 border border-primary/25 backdrop-blur-md p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xl"
//                       >
//                         <div className="flex items-start gap-2.5 text-left">
//                           <MapPin className="w-5 h-5 text-primary shrink-0 stroke-[1.8] mt-0.5" />
//                           <div>
//                             <h4 className="text-white font-serif text-sm font-semibold">{locations[activeIndex].name}</h4>
//                             <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{locations[activeIndex].desc}</p>
//                           </div>
//                         </div>
//                         <div className="shrink-0 flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-primary/15 pt-2 sm:pt-0 sm:pl-4 w-full sm:w-auto">
//                           <div className="flex flex-col text-left">
//                             <span className="text-[8px] uppercase tracking-wider text-muted-foreground font-semibold">Proximity</span>
//                             <span className="text-sm font-serif text-primary font-bold flex items-center gap-1 mt-0.5">
//                               <Navigation className="w-3.5 h-3.5 rotate-45 text-primary" />
//                               {locations[activeIndex].distance}
//                             </span>
//                           </div>
//                         </div>
//                       </motion.div>
//                     </AnimatePresence>
//                   </div>
//                 )}
//               </div>

//               {/* Bottom directions bar */}
//               <div className="p-4 border-t border-primary/10 bg-[#101311]/90 flex items-center justify-between">
//                 <div className="text-left">
//                   <h4 className="text-white font-serif text-sm">Nidhi Avenue Location</h4>
//                   <p className="text-xs text-primary tracking-wider uppercase">Bahadurpet, Alair</p>
//                 </div>
//                 <a
//                   href="https://maps.google.com/?q=Alair,Telangana"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="px-4 py-2 border border-primary/30 text-xs font-semibold text-primary uppercase tracking-wider hover:bg-primary hover:text-black transition-all"
//                 >
//                   Get Directions
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Map, Compass } from "lucide-react";

export default function Location() {
  const locations = [
    { name: "Hyderabad–Warangal Highway (NH-163)", distance: "100 m", desc: "Direct connectivity to the growth corridor", x: 65, y: 40 },
    { name: "Regional Ring Road (RRR)", distance: "Very Close", desc: "Future growth catalyst route corridor", x: 80, y: 48 },
    { name: "Alair Railway Station & Town", distance: "5 km / 15 min", desc: "Convenient rail & road linkage, 15 min drive", x: 30, y: 35 },
    { name: "Bhongir Town & Railway Station", distance: "15 min", desc: "Commercial hub and district headquarter access", x: 25, y: 60 },
    { name: "Yadadri Temple", distance: "20 min", desc: "World-class spiritual destination", x: 45, y: 20 },
    { name: "Jeedikal Ramalayam Temple", distance: "5 min", desc: "Famous historical spiritual temple", x: 55, y: 15 },
    { name: "Kolanupaka Jain Mandir", distance: "15 min", desc: "Famous heritage spiritual destination", x: 35, y: 25 },
    { name: "Kallem Textile Park", distance: "5 km", desc: "Upcoming industrial employment zone", x: 75, y: 65 },
    { name: "Jangaon District Head Quarters", distance: "12 km", desc: "Major district hub", x: 85, y: 35 },
    { name: "Bhongir Dist Head Quarters", distance: "20 km", desc: "District administrative center", x: 22, y: 52 },
    { name: "Bhongir Fort", distance: "20 km", desc: "Popular tourist destination and heritage site", x: 20, y: 68 },
    { name: "Government IT-Companies Corridor", distance: "Along Hwy", desc: "Announced industrial & IT parks on Highway", x: 60, y: 80 },
    { name: "Municipal 6th Ward", distance: "In Site", desc: "Venture falls under the Alair municipality", x: 45, y: 55 }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'strategic' | 'google'>('strategic');

  // Auto rotation every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === locations.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [locations.length]);

  return (
    <section id="location" className="py-24 bg-background relative overflow-hidden border-t border-primary/20">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes dash_pulse_567 {
          to {
            stroke-dashoffset: -20;
          }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(212, 175, 55, 0.2);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(212, 175, 55, 0.4);
        }
      `}} />
      
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-secondary/15 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Connectivity Map</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-white">
            At the Center of <span className="italic text-primary">Opportunity</span>
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Nidhi Avenue sits at Bahadurpet, Alair, alongside the fast-developing Hyderabad-Warangal NH-163 corridor, promising exceptional appreciation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Side: Interactive Route Map */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <div className="relative border border-primary/20 bg-card w-full flex-1 min-h-[450px] shadow-2xl flex flex-col justify-between overflow-hidden">
              {/* Tab Selector */}
              <div className="flex border-b border-primary/10 bg-[#101311] z-20">
                <button
                  onClick={() => setActiveTab('strategic')}
                  className={`flex-1 py-3.5 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${
                    activeTab === 'strategic'
                      ? 'border-primary text-primary bg-primary/5'
                      : 'border-transparent text-muted-foreground hover:text-white'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  Strategic Network Map
                </button>
                <button
                  onClick={() => setActiveTab('google')}
                  className={`flex-1 py-3.5 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border-b-2 transition-all ${
                    activeTab === 'google'
                      ? 'border-primary text-primary bg-primary/5'
                      : 'border-transparent text-muted-foreground hover:text-white'
                  }`}
                >
                  <Map className="w-4 h-4" />
                  Google Maps
                </button>
              </div>

              {/* Map Contents */}
              <div className="relative flex-1 bg-[#090B0A] min-h-[380px] flex items-center justify-center">
                {activeTab === 'google' ? (
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15215.823908865768!2d79.0308!3d17.6397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcd4fdff79b9087%3A0xe9dbb5f9037a3f4e!2sAlair%2C%20Telangana%20508101!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                    className="w-full h-full absolute inset-0 border-none grayscale-[60%] invert-[90%] contrast-[110%] opacity-85 hover:grayscale-0 hover:invert-0 hover:opacity-100 transition-all duration-700"
                    allowFullScreen={true}
                    loading="lazy"
                    title="Nidhi Avenue Interactive Location Map"
                  ></iframe>
                ) : (
                  /* Custom Interactive Network Map */
                  <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
                    {/* Grid background lines */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:30px_30px]"></div>
                    
                    {/* Compass radial lines */}
                    <div className="absolute w-[350px] h-[350px] rounded-full border border-primary/5 flex items-center justify-center">
                      <div className="w-[200px] h-[200px] rounded-full border border-primary/5 flex items-center justify-center">
                        <div className="w-[80px] h-[80px] rounded-full border border-primary/5"></div>
                      </div>
                    </div>

                    {/* Network connectivity lines */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                      {locations.map((loc, idx) => (
                        <line
                          key={idx}
                          x1="50%"
                          y1="50%"
                          x2={`${loc.x}%`}
                          y2={`${loc.y}%`}
                          className={`stroke-[1.5] transition-all duration-700 ${
                            activeIndex === idx 
                              ? "stroke-primary opacity-60 [stroke-dasharray:4] [animation:dash_pulse_567_1.5s_infinite_linear]" 
                              : "stroke-primary/10 opacity-30"
                          }`}
                          style={{
                            animation: activeIndex === idx ? 'dash_pulse_567 1.5s infinite linear' : 'none'
                          }}
                        />
                      ))}
                    </svg>

                    {/* Central Site Node: Nidhi Avenue */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                      <div className="relative w-7 h-7 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></div>
                        <div className="w-3.5 h-3.5 bg-primary rounded-full border border-black shadow-[0_0_15px_rgba(212,175,55,1)]"></div>
                      </div>
                      <span className="text-[10px] uppercase tracking-widest text-primary font-bold bg-[#101311] border border-primary/20 px-2 py-0.5 mt-1 whitespace-nowrap shadow-md">
                        Nidhi Avenue
                      </span>
                    </div>

                    {/* Outer Nodes */}
                    {locations.map((loc, idx) => {
                      const isActive = activeIndex === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => setActiveIndex(idx)}
                          style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/node cursor-pointer z-10"
                        >
                          <div className="relative flex items-center justify-center w-5 h-5">
                            {isActive && (
                              <div className="absolute -inset-2 rounded-full border border-primary bg-primary/15 animate-pulse"></div>
                            )}
                            <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                              isActive 
                                ? "bg-primary scale-125 shadow-[0_0_8px_rgba(212,175,55,1)]" 
                                : "bg-muted-foreground/60 group-hover/node:bg-white"
                            }`}></div>
                          </div>
                          
                          {/* Label (only shows if active or hovered) */}
                          <span className={`text-[9px] font-sans tracking-wide px-1.5 py-0.5 rounded border mt-1 whitespace-nowrap transition-all duration-300 ${
                            isActive 
                              ? "bg-primary border-primary text-black font-bold opacity-100 scale-105" 
                              : "bg-[#101311]/85 border-primary/10 text-muted-foreground opacity-50 group-hover/node:opacity-100"
                          }`}>
                            {loc.name.split(" ")[0]}
                          </span>
                        </button>
                      );
                    })}

                    {/* Dynamic floating HUD active detail overlay */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="absolute bottom-4 left-4 right-4 bg-[#101311]/90 border border-primary/25 backdrop-blur-md p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xl"
                      >
                        <div className="flex items-start gap-2.5 text-left">
                          <MapPin className="w-5 h-5 text-primary shrink-0 stroke-[1.8] mt-0.5" />
                          <div>
                            <h4 className="text-white font-serif text-sm font-semibold">{locations[activeIndex].name}</h4>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{locations[activeIndex].desc}</p>
                          </div>
                        </div>
                        <div className="shrink-0 flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-primary/15 pt-2 sm:pt-0 sm:pl-4 w-full sm:w-auto">
                          <div className="flex flex-col text-left">
                            <span className="text-[8px] uppercase tracking-wider text-muted-foreground font-semibold">Proximity</span>
                            <span className="text-sm font-serif text-primary font-bold flex items-center gap-1 mt-0.5">
                              <Navigation className="w-3.5 h-3.5 rotate-45 text-primary" />
                              {locations[activeIndex].distance}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Bottom directions bar */}
              <div className="p-4 border-t border-primary/10 bg-[#101311]/90 flex items-center justify-between">
                <div className="text-left">
                  <h4 className="text-white font-serif text-sm">Nidhi Avenue Location</h4>
                  <p className="text-xs text-primary tracking-wider uppercase">Bahadurpet, Alair</p>
                </div>
                <a
                  href="https://maps.google.com/?q=Alair,Telangana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-primary/30 text-xs font-semibold text-primary uppercase tracking-wider hover:bg-primary hover:text-black transition-all"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Scrollable Vertical Location Cards List */}
          <div className="lg:col-span-6 flex flex-col gap-4 max-h-[580px] overflow-y-auto pr-3 custom-scrollbar">
            {locations.map((loc, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`p-5 border text-left transition-all duration-300 flex flex-col justify-between cursor-pointer w-full shrink-0 rounded-none ${
                    isActive 
                      ? "border-primary bg-primary/5 shadow-[0_0_15px_rgba(212,175,55,0.15)] animate-pulse-subtle" 
                      : "border-primary/10 bg-card hover:border-primary/30 hover:bg-secondary/20"
                  }`}
                >
                  <div className="w-full">
                    <div className="flex items-start gap-2.5 mb-2 w-full justify-between">
                      <div className="flex items-start gap-2.5">
                        <MapPin className={`w-5 h-5 shrink-0 stroke-[1.8] mt-0.5 transition-colors ${
                          isActive ? "text-primary" : "text-primary/70"
                        }`} />
                        <h4 className={`text-sm sm:text-base font-serif leading-tight font-medium transition-colors ${
                          isActive ? "text-primary" : "text-white"
                        }`}>
                          {loc.name}
                        </h4>
                      </div>
                      <span className="text-xs font-serif text-primary font-bold flex items-center gap-1 shrink-0 bg-secondary/20 px-2 py-0.5 border border-primary/10">
                        <Navigation className="w-3 h-3 rotate-45 text-primary" />
                        {loc.distance}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed pl-7">
                      {loc.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
