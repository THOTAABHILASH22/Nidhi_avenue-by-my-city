// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronLeft, ChevronRight, X, Maximize2, Minimize2 } from "lucide-react";
// import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

// export default function Gallery() {
//   const images = [
//     // { src: "/gallery-1.png", title: "Premium CC Roads", size: "col-span-2 row-span-2" },
//     { src: "/road.png", title: "Premium CC Roads", size: "col-span-2 row-span-2" },
//     { src: "/nidhi.png.png", title: "road map", size: "col-span-4 row-span-4" },
    
//     { src: "/gallery-1.png", title: "Avenue Plantations", size: "width={300} height={200}" },
//     { src: "/main.png.png", title: "main page", size: " width={100} height={300} " },
//     // { src: "/gallery-4.png", title: "Beautiful Green Parks", size: "col-span-2 row-span-2" },
//      { src: "/my city infra.png", title: "logo ", size: "col-span-2 row-span-2" },
//       { src: "/layoutpic.png.png", title: "layout plots", size: "col-span-2 row-span-2" },

//   ];

//   const [activeIdx, setActiveIdx] = useState<number | null>(null);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   useBodyScrollLock(activeIdx !== null);

//   const handlePrev = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (activeIdx === null) return;
//     setActiveIdx((prev) => (prev === 0 ? images.length - 1 : prev! - 1));
//   };

//   const handleNext = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (activeIdx === null) return;
//     setActiveIdx((prev) => (prev === images.length - 1 ? 0 : prev! + 1));
//   };

//   const toggleLightboxFullscreen = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     setIsFullscreen(!isFullscreen);
//   };

//   return (
//     <section id="gallery" className="py-24 bg-card relative overflow-hidden">
//       <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
//         <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
//           <div>
//             <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Project Portfolio</h2>
//             <h3 className="text-3xl md:text-5xl font-serif text-white">Visualizing <span className="italic text-primary">Luxury</span></h3>
//           </div>
//           <p className="text-muted-foreground max-w-md text-sm leading-relaxed md:text-right">
//             Explore authentic actual site photographs of Nidhi Avenue. Experience the infrastructural perfection, natural aesthetics, and completed works.
//           </p>
//         </div>

//         {/* Masonry-style Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[220px]">
//           {images.map((img, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, scale: 0.96 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: idx * 0.1 }}
//               onClick={() => setActiveIdx(idx)}
//               className={`relative overflow-hidden border border-primary/10 group cursor-pointer ${
//                 idx === 1 ? "lg:row-span-2 lg:col-span-1" : ""
//               } ${idx === 2 ? "lg:col-span-2" : ""}`}
//             >
//               <img
//                 src={img.src}
//                 alt={img.title}
//                 loading="lazy"
//                 className="w-full h-full object-cover transition-transform duration-[800ms] group-hover:scale-110 group-hover:grayscale-0 grayscale-[10%]"
//               />
//               {/* Glass overlay */}
//               <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 flex flex-col justify-end p-6">
//                 <span className="text-[10px] tracking-widest text-primary uppercase font-bold mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">View Image</span>
//                 <h4 className="text-white font-serif text-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
//                   {img.title}
//                 </h4>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Lightbox Modal */}
//       <AnimatePresence>
//         {activeIdx !== null && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 select-none"
//             onClick={() => setActiveIdx(null)}
//           >
//             {/* Close Button */}
//             <button
//               onClick={() => setActiveIdx(null)}
//               className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-30"
//             >
//               <X className="w-5 h-5" />
//             </button>

//             {/* Scale controls */}
//             <button
//               onClick={toggleLightboxFullscreen}
//               className="absolute top-4 left-4 sm:top-8 sm:left-8 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-30"
//               aria-label="Toggle Fullscreen"
//             >
//               {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
//             </button>

//             {/* Slider Controls */}
//             <button
//               onClick={handlePrev}
//               className="absolute left-4 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-20"
//               aria-label="Previous image"
//             >
//               <ChevronLeft className="w-6 h-6" />
//             </button>
//             <button
//               onClick={handleNext}
//               className="absolute right-4 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-20"
//               aria-label="Next image"
//             >
//               <ChevronRight className="w-6 h-6" />
//             </button>

//             {/* Main Lightbox Frame */}
//             <motion.div
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
//               transition={{ duration: 0.3 }}
//               className={`relative bg-black max-w-5xl w-full flex items-center justify-center overflow-hidden border border-primary/20 ${
//                 isFullscreen ? "h-full max-h-none border-none" : "aspect-video"
//               }`}
//               onClick={(e) => e.stopPropagation()}
//             >
//               <img
//                 src={images[activeIdx].src}
//                 alt={images[activeIdx].title}
//                 className={`max-w-full max-h-full object-contain ${
//                   isFullscreen ? "w-screen h-screen" : "w-full h-full"
//                 }`}
//               />
              
//               {/* Image Title Label */}
//               <div className="absolute bottom-4 left-4 bg-black/80 px-4 py-2 border border-primary/20 text-white font-serif text-sm backdrop-blur-sm">
//                 <span className="text-primary text-[10px] tracking-widest block uppercase font-bold mb-0.5">Gallery {activeIdx + 1} of {images.length}</span>
//                 {images[activeIdx].title}
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// // }
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronLeft, ChevronRight, X, Maximize2, Minimize2 } from "lucide-react";
// import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

// export default function Gallery() {
//   const images = [
//     // { src: "/gallery-1.png", title: "Premium CC Roads" },
//     { src: "/road.png", title: "Premium CC Roads" },
//     { src: "/park.png", title: "park view" },

//     { src: "/gallery-2.png", title: "Avenue Plantations" },
//     { src: "/gallery-3.png", title: "Venture Open Plots" },
//     // { src: "/gallery-4.png", title: "Beautiful Green Parks" },
//     { src: "/nidhi.png.png", title: "route map located" },
//     // { src: "/my city infra.png", title: "logo " },
//     { src: "/layoutpic.png.png", title: "layout plots" },
//   ];

//   const [activeIdx, setActiveIdx] = useState<number | null>(null);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   useBodyScrollLock(activeIdx !== null);

//   const handlePrev = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (activeIdx === null) return;
//     setActiveIdx((prev) => (prev === 0 ? images.length - 1 : prev! - 1));
//   };

//   const handleNext = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     if (activeIdx === null) return;
//     setActiveIdx((prev) => (prev === images.length - 1 ? 0 : prev! + 1));
//   };

//   const toggleLightboxFullscreen = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     setIsFullscreen(!isFullscreen);
//   };

//   return (
//     <section id="gallery" className="py-24 bg-card relative overflow-hidden">
//       <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
//         <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
//           <div>
//             <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Project Portfolio</h2>
//             <h3 className="text-4xl md:text-5xl font-serif text-white">Visualizing <span className="italic text-primary">Luxury</span></h3>
//           </div>
//           <p className="text-muted-foreground max-w-md text-sm leading-relaxed md:text-right">
//             Explore authentic actual site photographs of Nidhi Avenue. Experience the infrastructural perfection, natural aesthetics, and completed works.
//           </p>
//         </div>

//         {/* Uniform Grid - all images same size */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {images.map((img, idx) => (
//             <motion.div
//               key={idx}
//               initial={{ opacity: 0, scale: 0.96 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: idx * 0.1 }}
//               onClick={() => setActiveIdx(idx)}
//               className="relative overflow-hidden border border-primary/10 group cursor-pointer aspect-square"
//             >
//               <img
//                 src={img.src}
//                 alt={img.title}
//                 loading="lazy"
//                 className="w-full h-full object-cover transition-transform duration-[800ms] group-hover:scale-110 group-hover:grayscale-0 grayscale-[10%]"
//               />
//               {/* Glass overlay */}
//               <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 flex flex-col justify-end p-6">
//                 <span className="text-[10px] tracking-widest text-primary uppercase font-bold mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">View Image</span>
//                 <h4 className="text-white font-serif text-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
//                   {img.title}
//                 </h4>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Lightbox Modal */}
//       <AnimatePresence>
//         {activeIdx !== null && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 select-none"
//             onClick={() => setActiveIdx(null)}
//           >
//             {/* Close Button */}
//             <button
//               onClick={() => setActiveIdx(null)}
//               className="absolute top-4 right-4 sm:top-8 sm:right-8 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-30"
//             >
//               <X className="w-5 h-5" />
//             </button>

//             {/* Scale controls */}
//             <button
//               onClick={toggleLightboxFullscreen}
//               className="absolute top-4 left-4 sm:top-8 sm:left-8 w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-30"
//               aria-label="Toggle Fullscreen"
//             >
//               {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
//             </button>

//             {/* Slider Controls */}
//             <button
//               onClick={handlePrev}
//               className="absolute left-4 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-20"
//               aria-label="Previous image"
//             >
//               <ChevronLeft className="w-6 h-6" />
//             </button>
//             <button
//               onClick={handleNext}
//               className="absolute right-4 w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-20"
//               aria-label="Next image"
//             >
//               <ChevronRight className="w-6 h-6" />
//             </button>

//             {/* Main Lightbox Frame */}
//             <motion.div
//               initial={{ scale: 0.95, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.95, opacity: 0 }}
//               transition={{ duration: 0.3 }}
//               className={`relative bg-black max-w-5xl w-full flex items-center justify-center overflow-hidden border border-primary/20 ${
//                 isFullscreen ? "h-full max-h-none border-none" : "aspect-video"
//               }`}
//               onClick={(e) => e.stopPropagation()}
//             >
//               <img
//                 src={images[activeIdx].src}
//                 alt={images[activeIdx].title}
//                 className={`max-w-full max-h-full object-contain ${
//                   isFullscreen ? "w-screen h-screen" : "w-full h-full"
//                 }`}
//               />
              
//               {/* Image Title Label */}
//               <div className="absolute bottom-4 left-4 bg-black/80 px-4 py-2 border border-primary/20 text-white font-serif text-sm backdrop-blur-sm">
//                 <span className="text-primary text-[10px] tracking-widest block uppercase font-bold mb-0.5">Gallery {activeIdx + 1} of {images.length}</span>
//                 {images[activeIdx].title}
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }


import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Maximize2, Minimize2 } from "lucide-react";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

export default function Gallery() {
  const images = [
    { src: "/road.png", title: "Premium CC Roads" },
    { src: "/park.png", title: "park view" },
    { src: "/gallery-2.png", title: "Avenue Plantations" },
    { src: "/gallery-3.png", title: "Venture Open Plots" },
    { src: "/nidhi.png.png", title: "route map located" },
    { src: "/layoutpic.png.png", title: "layout plots" },
  ];

  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  useBodyScrollLock(activeIdx !== null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx === null) return;
    setActiveIdx((prev) => (prev === 0 ? images.length - 1 : prev! - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx === null) return;
    setActiveIdx((prev) => (prev === images.length - 1 ? 0 : prev! + 1));
  };

  const toggleLightboxFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFullscreen(!isFullscreen);
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16 gap-4 sm:gap-6">
          <div>
            <h2 className="text-xs sm:text-sm font-sans tracking-widest text-primary uppercase mb-2 sm:mb-3">
              Project Portfolio
            </h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white">
              Visualizing <span className="italic text-primary">Luxury</span>
            </h3>
          </div>
          <p className="text-muted-foreground max-w-md text-sm leading-relaxed md:text-right">
            Explore authentic actual site photographs of Nidhi Avenue. Experience the
            infrastructural perfection, natural aesthetics, and completed works.
          </p>
        </div>

        {/* Uniform Grid - responsive columns */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              onClick={() => setActiveIdx(idx)}
              className="relative overflow-hidden border border-primary/10 group cursor-pointer aspect-square active:scale-[0.98] transition-transform"
            >
              <img
                src={img.src}
                alt={img.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[800ms] group-hover:scale-110 group-hover:grayscale-0 grayscale-[10%]"
              />
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-black/40 sm:bg-black/40 group-hover:bg-black/10 transition-colors duration-500 flex flex-col justify-end p-3 sm:p-6">
                <span className="text-[9px] sm:text-[10px] tracking-widest text-primary uppercase font-bold mb-0.5 sm:mb-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                  View Image
                </span>
                <h4 className="text-white font-serif text-sm sm:text-lg leading-tight translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0 transition-transform duration-300">
                  {img.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 select-none"
            onClick={() => setActiveIdx(null)}
          >
            {/* Top control bar (mobile: row at top, not overlapping image) */}
            <div
              className="absolute top-0 left-0 right-0 flex items-center justify-between px-3 py-3 sm:top-8 sm:px-8 z-30"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={toggleLightboxFullscreen}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60"
                aria-label="Toggle Fullscreen"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>

              <button
                onClick={() => setActiveIdx(null)}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60"
                aria-label="Close"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Slider Controls */}
            <button
              onClick={handlePrev}
              className="absolute left-1 sm:left-4 w-9 h-9 sm:w-14 sm:h-14 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-20"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-1 sm:right-4 w-9 h-9 sm:w-14 sm:h-14 rounded-full border border-primary/30 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors bg-black/60 z-20"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Main Lightbox Frame */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`relative bg-black w-full flex items-center justify-center overflow-hidden border border-primary/20 mt-14 sm:mt-0 ${
                isFullscreen
                  ? "h-[calc(100%-3.5rem)] sm:h-full max-h-none border-none max-w-none"
                  : "aspect-[4/3] sm:aspect-video max-w-5xl mx-8 sm:mx-16"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[activeIdx].src}
                alt={images[activeIdx].title}
                className="max-w-full max-h-full w-full h-full object-contain"
              />

              {/* Image Title Label */}
              <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-auto bg-black/80 px-3 py-1.5 sm:px-4 sm:py-2 border border-primary/20 text-white font-serif text-xs sm:text-sm backdrop-blur-sm">
                <span className="text-primary text-[9px] sm:text-[10px] tracking-widest block uppercase font-bold mb-0.5">
                  Gallery {activeIdx + 1} of {images.length}
                </span>
                <span className="truncate block">{images[activeIdx].title}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}