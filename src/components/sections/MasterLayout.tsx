import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCcw, Maximize, Minimize, Download, Hand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

export default function MasterLayout() {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  useBodyScrollLock(isFullscreen);

  // Reset zoom and position
  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = () => {
    setScale((prev) => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  };

  // Drag interaction
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (scale === 1) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    
    // Constraints calculation
    const container = containerRef.current;
    const img = imageRef.current;
    if (!container || !img) return;

    let newX = e.clientX - dragStart.current.x;
    let newY = e.clientY - dragStart.current.y;

    // Apply basic bounding constraints based on scale
    const maxDragX = (container.clientWidth * (scale - 1)) / 2;
    const maxDragY = (container.clientHeight * (scale - 1)) / 2;

    newX = Math.max(-maxDragX, Math.min(maxDragX, newX));
    newY = Math.max(-maxDragY, Math.min(maxDragY, newY));

    setPosition({ x: newX, y: newY });
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile pan
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (scale === 1 || e.touches.length !== 1) return;
    setIsDragging(true);
    const touch = e.touches[0];
    dragStart.current = { x: touch.clientX - position.x, y: touch.clientY - position.y };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || e.touches.length !== 1) return;
    const touch = e.touches[0];
    
    const container = containerRef.current;
    if (!container) return;

    let newX = touch.clientX - dragStart.current.x;
    let newY = touch.clientY - dragStart.current.y;

    const maxDragX = (container.clientWidth * (scale - 1)) / 2;
    const maxDragY = (container.clientHeight * (scale - 1)) / 2;

    newX = Math.max(-maxDragX, Math.min(maxDragX, newX));
    newY = Math.max(-maxDragY, Math.min(maxDragY, newY));

    setPosition({ x: newX, y: newY });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Download Layout Image
  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement("a");
    // link.href = "/aerial.png";
    link.href="/layoutpic.png.png"
    link.download = "Nidhi_Avenue_Master_Layout.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Sync ESC key to exit fullscreen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
        handleReset();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section id="layout" className="py-24 bg-background relative overflow-hidden border-t border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Venture Map</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-white">
            Interactive <span className="italic text-primary">Master Layout</span>
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Explore the master plan of Nidhi Avenue. Zoom, pan, and review plot distributions, blacktop roads, open spaces, and premium parks.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto border border-primary/20 bg-card p-2 shadow-2xl">
          {/* Zoom Instructions Overlay */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 bg-black/75 backdrop-blur-sm border border-primary/20 text-xs text-white">
            <Hand className="w-3.5 h-3.5 text-primary" />
            <span>{scale > 1 ? "Drag to Pan" : "Zoom in to Pan"}</span>
          </div>

          {/* Interactive Container */}
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={`relative overflow-hidden aspect-[4/3] w-full bg-black/30 flex items-center justify-center select-none ${
              scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-default"
            }`}
          >
            <img
              ref={imageRef}
              src="/layoutpic.png.png"
              alt="Nidhi Avenue Project Master Plan Layout"
              draggable="false"
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                transition: isDragging ? "none" : "transform 0.3s ease-out",
              }}
              className="w-full h-full object-contain max-h-full max-w-full"
            />
          </div>

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-t border-primary/10 bg-[#101311]/90">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handleZoomIn}
                className="border-primary/30 text-white hover:text-primary hover:border-primary w-10 h-10 rounded-none bg-background/50"
                aria-label="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleZoomOut}
                disabled={scale === 1}
                className="border-primary/30 text-white hover:text-primary hover:border-primary w-10 h-10 rounded-none bg-background/50 disabled:opacity-50"
                aria-label="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleReset}
                disabled={scale === 1 && position.x === 0 && position.y === 0}
                className="border-primary/30 text-white hover:text-primary hover:border-primary w-10 h-10 rounded-none bg-background/50 disabled:opacity-50"
                aria-label="Reset Zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setIsFullscreen(true)}
                className="border-primary/30 text-white hover:text-primary hover:border-primary h-10 px-4 rounded-none bg-background/50 flex items-center gap-2 font-medium text-xs tracking-wider uppercase"
              >
                <Maximize className="w-4 h-4" />
                <span>Fullscreen</span>
              </Button>
              {/* <Button
                onClick={handleDownload}
                className="bg-primary hover:bg-primary/90 text-black h-10 px-4 rounded-none flex items-center gap-2 font-bold text-xs tracking-wider uppercase"
              >
                <Download className="w-4 h-4" />
                <span>Download Layout</span>
              </Button> */}
            </div>
          </div>

        </div>
      </div>

      {/* Fullscreen Modal View */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/98 flex flex-col justify-between p-4"
          >
            {/* Header controls */}
            <div className="flex items-center justify-between border-b border-primary/20 p-4 z-10">
              <span className="font-serif text-white text-lg tracking-wide">Nidhi Avenue Master Layout</span>
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={handleDownload}
                  className="border-primary/30 text-white hover:text-primary hover:border-primary rounded-none h-10 px-4 flex items-center gap-2 text-xs tracking-wider uppercase"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </Button>
                <Button
                  onClick={() => {
                    setIsFullscreen(false);
                    handleReset();
                  }}
                  className="bg-primary hover:bg-primary/95 text-black rounded-none h-10 px-4 flex items-center gap-2 text-xs tracking-wider uppercase font-bold"
                >
                  <Minimize className="w-4 h-4" />
                  <span>Close</span>
                </Button>
              </div>
            </div>

            {/* Interactive container */}
            <div
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="flex-1 w-full relative overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
            >
              <img
                // src="/aerial.png"
                src="/layoutpic.png.png"
                alt="Nidhi Avenue Master Layout Fullscreen"
                draggable="false"
                style={{
                  transform: `translate(${position.x}px, ${position.y}px) scale(${scale * 1.5})`,
                  transition: isDragging ? "none" : "transform 0.2s ease-out",
                }}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Bottom floating zoom actions */}
            <div className="flex justify-center gap-3 p-4 z-10">
              <Button
                variant="outline"
                onClick={() => setScale((prev) => Math.min(prev + 0.5, 5))}
                className="border-primary/30 text-white hover:text-primary rounded-none bg-black/80 h-11 w-11"
              >
                <ZoomIn className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                onClick={() => setScale((prev) => Math.max(prev - 0.5, 1))}
                className="border-primary/30 text-white hover:text-primary rounded-none bg-black/80 h-11 w-11"
              >
                <ZoomOut className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                onClick={handleReset}
                className="border-primary/30 text-white hover:text-primary rounded-none bg-black/80 h-11 w-11"
              >
                <RotateCcw className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
