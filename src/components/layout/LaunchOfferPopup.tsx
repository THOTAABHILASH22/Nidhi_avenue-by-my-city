// //  import { useCallback, useEffect, useRef, useState } from "react";
// // import { AnimatePresence, motion } from "framer-motion";
// // import { X, Calendar, Clock, Users, Check, ShieldCheck, Sparkles, Map } from "lucide-react";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Textarea } from "@/components/ui/textarea";
// // import { useThrottledScroll } from "@/hooks/use-throttled-scroll";
// // import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

// // // Carousel images
// // const projectPhotos = [
// //   "/hero.png",
// //   "/aerial.png",
// //   "/park.png",
// //   "/clubhouse.png"
// // ];

// // const SHOW_INTERVAL_MS = 30000; // popup re-appears every 30 seconds
// // const REOPEN_COOLDOWN_MS = 3000; // small cooldown so it can't double-fire
// // const SCROLL_TRIGGER_DEPTH = 0.5; // 50% scroll depth
// // const SESSION_KEY_SEEN = "nidhi_avenue_popup_seen"; // popup has been shown once this session
// // const SESSION_KEY_CONVERTED = "nidhi_avenue_converted"; // user submitted the form this session

// // export default function LaunchOfferPopup() {
// //   const [open, setOpen] = useState(false);
// //   const [formType, setFormType] = useState<'book-visit' | 'register'>('book-visit');
// //   const [submitted, setSubmitted] = useState(false);
// //   const [activeSlide, setActiveSlide] = useState(0);
// //   const [form, setForm] = useState({
// //     fullName: "",
// //     phone: "",
// //     email: "",
// //     visitDate: "",
// //     visitTime: "",
// //     numVisitors: "1",
// //     plotSize: "120 Sq. Yards",
// //     message: "",
// //     authorized: true
// //   });

// //   // Refs (not state) drive the gating logic so a single popup instance never
// //   // fires twice, regardless of how many scroll/time/exit-intent events fire.
// //   const hasSubmitted = useRef(false);
// //   const hasBeenShownThisSession = useRef(false);
// //   const isShowing = useRef(false); // mirrors `open`, but readable synchronously inside listeners
// //   const lastShownAt = useRef<number>(0);

// //   // On mount, restore session state so the popup respects prior visits within
// //   // the same browser session (never re-shown after submit).
// //   useEffect(() => {
// //     if (sessionStorage.getItem(SESSION_KEY_CONVERTED) === "true") {
// //       hasSubmitted.current = true;
// //       hasBeenShownThisSession.current = true;
// //     }
// //     if (sessionStorage.getItem(SESSION_KEY_SEEN) === "true") {
// //       hasBeenShownThisSession.current = true;
// //     }
// //   }, []);

// //   const triggerPopup = useCallback((type: 'book-visit' | 'register' = 'book-visit') => {
// //     // Guard against every re-entrancy path: already open, already submitted,
// //     // already shown once this session, or still inside the cooldown window.
// //     if (isShowing.current || hasSubmitted.current || hasBeenShownThisSession.current) return;

// //     const now = Date.now();
// //     if (lastShownAt.current && now - lastShownAt.current < REOPEN_COOLDOWN_MS) return;

// //     isShowing.current = true;
// //     lastShownAt.current = now;
// //     hasBeenShownThisSession.current = true;
// //     sessionStorage.setItem(SESSION_KEY_SEEN, "true");

// //     setFormType(type);
// //     setOpen(true);
// //   }, []);

// //   // Repeating time-based trigger: opens the popup every 30 seconds as long as
// //   // it's not already open and the user hasn't submitted the form. This one
// //   // intentionally bypasses the "seen once" session gate so it keeps coming
// //   // back every interval, unlike the scroll/exit-intent triggers below.
// //   const openRepeatingPopup = useCallback(() => {
// //     if (isShowing.current || hasSubmitted.current) return;

// //     const now = Date.now();
// //     if (lastShownAt.current && now - lastShownAt.current < REOPEN_COOLDOWN_MS) return;

// //     isShowing.current = true;
// //     lastShownAt.current = now;
// //     hasBeenShownThisSession.current = true;
// //     sessionStorage.setItem(SESSION_KEY_SEEN, "true");

// //     setFormType('book-visit');
// //     setOpen(true);
// //   }, []);

// //   // Slide rotation
// //   useEffect(() => {
// //     if (!open) return;
// //     const interval = setInterval(() => {
// //       setActiveSlide((prev) => (prev === projectPhotos.length - 1 ? 0 : prev + 1));
// //     }, 20000);
// //     return () => clearInterval(interval);
// //   }, [open]);

// //   // Scroll trigger (50% scroll depth) - throttled to one check per animation
// //   // frame so rapid scroll events can never queue up multiple triggers. The
// //   // listener is disabled entirely once the popup has been shown this
// //   // session, so it can never fire again from scrolling.
// //   useThrottledScroll(() => {
// //     if (hasSubmitted.current || hasBeenShownThisSession.current) return;
// //     const scrolled = window.scrollY;
// //     const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
// //     if (maxScroll > 0 && scrolled / maxScroll >= SCROLL_TRIGGER_DEPTH) {
// //       triggerPopup('book-visit');
// //     }
// //   }, !hasBeenShownThisSession.current);

// //   // Repeating time trigger (every 30 seconds) + exit intent, plus the
// //   // explicit open-popup event used by CTA buttons elsewhere on the site.
// //   // useEffect(() => {
// //   //   const intervalTimer = setInterval(() => {
// //   //     openRepeatingPopup();
// //   //   }, SHOW_INTERVAL_MS);
// //   useEffect(() => {
// //   const intervalTimer = setInterval(() => {
// //     openRepeatingPopup();
// //   }, SHOW_INTERVAL_MS);
  

// //     const handleMouseLeave = (e: MouseEvent) => {
// //       if (e.clientY < 30) {
// //         triggerPopup('book-visit');
// //       }
// //     };
// //     document.addEventListener("mouseleave", handleMouseLeave);

// //     // Explicit CTA-triggered opens always bypass the "seen once" gate, since
// //     // the user is intentionally requesting the form - but never stack a
// //     // second popup on top of one that's already open.
// //     const handleExplicitOpen = (e: Event) => {
// //       if (isShowing.current) return;
// //       const customEvent = e as CustomEvent;
// //       const type = customEvent.detail?.type || 'book-visit';
// //       isShowing.current = true;
// //       hasBeenShownThisSession.current = true;
// //       lastShownAt.current = Date.now();
// //       sessionStorage.setItem(SESSION_KEY_SEEN, "true");
// //       setFormType(type);
// //       setOpen(true);
// //     };
// //     window.addEventListener("open-popup", handleExplicitOpen as EventListener);

// //     return () => {
// //       clearInterval(intervalTimer);
// //       document.removeEventListener("mouseleave", handleMouseLeave);
// //       window.removeEventListener("open-popup", handleExplicitOpen as EventListener);
// //     };
// //   }, [triggerPopup, openRepeatingPopup]);

// //   // Disable background page scrolling while the popup is open.
// //   useBodyScrollLock(open);

// //   const close = () => {
// //     setOpen(false);
// //     isShowing.current = false;
// //     // Per-session behavior: once closed (without submitting), the popup will
// //     // still reappear on the next 30-second interval tick.
// //   };

// //   const handleInputChange = (field: keyof typeof form) => (
// //     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
// //   ) => {
// //     setForm((prev) => ({ ...prev, [field]: e.target.value }));
// //   };

// //   const handleCheckboxChange = (checked: boolean) => {
// //     setForm((prev) => ({ ...prev, authorized: checked }));
// //   };

// //   const handleSubmit = (e: React.FormEvent) => {
// //     e.preventDefault();
// //     setSubmitted(true);
// //     hasSubmitted.current = true;
// //     hasBeenShownThisSession.current = true;
// //     sessionStorage.setItem(SESSION_KEY_CONVERTED, "true");
// //     sessionStorage.setItem(SESSION_KEY_SEEN, "true");

// //     // Auto close after 3 seconds
// //     setTimeout(() => {
// //       setOpen(false);
// //       isShowing.current = false;
// //     }, 3000);
// //   };

// //   return (
// //     <AnimatePresence>
// //       {open && (
// //         <motion.div
// //           initial={{ opacity: 0 }}
// //           animate={{ opacity: 1 }}
// //           exit={{ opacity: 0 }}
// //           className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
// //         >
// //           {/* Backdrop overlay click */}
// //           <div className="absolute inset-0" onClick={close} />

// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.95, y: 15 }}
// //             animate={{ opacity: 1, scale: 1, y: 0 }}
// //             exit={{ opacity: 0, scale: 0.95, y: 10 }}
// //             transition={{ duration: 0.4, ease: "easeOut" }}
// //             className="popup-glass border border-primary/25 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative w-full max-w-4xl max-h-[94dvh] sm:max-h-[92dvh] flex flex-col md:flex-row popup-no-scrollbar"
// //           >
// //             {/* Close action */}
// //             <button
// //               onClick={close}
// //               className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-primary/30 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary transition-colors bg-black/60 shrink-0"
// //               aria-label="Close dialog"
// //             >
// //               <X className="w-4 h-4" />
// //             </button>

// //             {/* Left Side: Static Photo (Hidden on Mobile) */}
// //             <div className="hidden md:block md:w-[42%] relative overflow-hidden bg-black/40 border-r border-primary/10">
// //               <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/30 to-black/50"></div>

// //               <img
// //                 src={formType === 'book-visit' ? '/aerial.png' : '/hero.png'}
// //                 alt={formType === 'book-visit' ? 'Nidhi Avenue Project Master Plan Layout' : 'Nidhi Avenue Luxury Entrance'}
// //                 className="absolute inset-0 w-full h-full object-cover"
// //               />

// //               {/* Side content details */}
// //               <div className="absolute inset-x-6 top-8 z-20">
// //                 <span className="inline-flex items-center gap-1 px-3 py-1 border border-primary/40 bg-black/60 backdrop-blur-sm text-[10px] font-bold text-primary uppercase tracking-widest rounded-full mb-3">
// //                   <Sparkles className="w-3 h-3 text-primary animate-pulse" />
// //                   Limited Units
// //                 </span>
// //                 <h4 className="text-2xl font-serif text-white leading-tight font-medium">
// //                   {formType === 'book-visit' ? 'Nidhi Avenue Layout Map' : 'Nidhi Avenue Villa Plots'}
// //                 </h4>
// //                 <p className="text-xs text-primary/80 tracking-widest uppercase font-medium mt-1">
// //                   Bahadurpet, Alair
// //                 </p>
// //               </div>

// //               <div className="absolute inset-x-6 bottom-16 z-20">
// //                 <p className="text-sm font-serif italic text-white/95 leading-relaxed">
// //                   {formType === 'book-visit'
// //                     ? "Explore our TS RERA approved layout map featuring 30ft wide internal blacktop roads and elite clubhouse amenities."
// //                     : "Secure your family's future with premium residential open plots alongside Hyderabad-Warangal corridor."}
// //                 </p>
// //               </div>
// //             </div>

// //             {/* Right Side: Booking Form */}
// //             <div className="w-full md:w-[58%] min-h-0 p-5 xs:p-6 sm:p-8 md:p-10 flex flex-col justify-start overflow-y-auto max-h-[94dvh] sm:max-h-[92dvh] popup-no-scrollbar">
// //               {!submitted ? (
// //                 <>
// //                   <div className="mb-5 sm:mb-6 pr-9 sm:pr-10">
// //                     <span className="text-[10px] tracking-widest uppercase font-bold text-primary">
// //                       {formType === 'book-visit' ? 'Schedule Visit' : 'Exclusive Access'}
// //                     </span>
// //                     <h3 className="text-xl xs:text-2xl sm:text-3xl font-serif text-white leading-tight mt-1">
// //                       {formType === 'book-visit' ? 'Book Site Visit' : 'Get Details'}
// //                     </h3>
// //                     <p className="text-xs text-muted-foreground mt-1">
// //                       {formType === 'book-visit'
// //                         ? 'Arrange a complimentary guided tour to Nidhi Avenue.'
// //                         : 'Register your details to get brochure, pricing, and availability.'}
// //                     </p>
// //                   </div>

// //                   <form className="space-y-3.5 sm:space-y-4" onSubmit={handleSubmit}>
// //                     <div className="space-y-1">
// //                       <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Full Name</label>
// //                       <Input
// //                         required
// //                         placeholder="Enter your name"
// //                         value={form.fullName}
// //                         onChange={handleInputChange("fullName")}
// //                         className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm"
// //                       />
// //                     </div>

// //                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                       <div className="space-y-1">
// //                         <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Phone Number</label>
// //                         <Input
// //                           required
// //                           type="tel"
// //                           placeholder="Phone number"
// //                           value={form.phone}
// //                           onChange={handleInputChange("phone")}
// //                           className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm"
// //                         />
// //                       </div>
// //                       <div className="space-y-1">
// //                         <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Email Address</label>
// //                         <Input
// //                           required
// //                           type="email"
// //                           placeholder="john@example.com"
// //                           value={form.email}
// //                           onChange={handleInputChange("email")}
// //                           className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm"
// //                         />
// //                       </div>
// //                     </div>

// //                     {formType === 'book-visit' && (
// //                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                         <div className="space-y-1">
// //                           <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
// //                             <Calendar className="w-3 h-3 text-primary" /> Date
// //                           </label>
// //                           <Input
// //                             required
// //                             type="date"
// //                             value={form.visitDate}
// //                             onChange={handleInputChange("visitDate")}
// //                             className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm text-white"
// //                           />
// //                         </div>
// //                         <div className="space-y-1">
// //                           <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
// //                             <Clock className="w-3 h-3 text-primary" /> Time
// //                           </label>
// //                           <Input
// //                             required
// //                             type="time"
// //                             value={form.visitTime}
// //                             onChange={handleInputChange("visitTime")}
// //                             className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm text-white"
// //                           />
// //                         </div>
// //                       </div>
// //                     )}

// //                     <div className={formType === 'book-visit' ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "w-full"}>
// //                       {formType === 'book-visit' && (
// //                         <div className="space-y-1">
// //                           <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
// //                             <Users className="w-3 h-3 text-primary" /> Visitors
// //                           </label>
// //                           <select
// //                             value={form.numVisitors}
// //                             onChange={(e) => setForm((prev) => ({ ...prev, numVisitors: e.target.value }))}
// //                             className="flex h-11 w-full border border-primary/20 bg-background/60 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-none text-white cursor-pointer"
// //                           >
// //                             <option value="1">1 Person</option>
// //                             <option value="2">2 Persons</option>
// //                             <option value="3">3 Persons</option>
// //                             <option value="4">4+ Persons</option>
// //                           </select>
// //                         </div>
// //                       )}
// //                       <div className="space-y-1">
// //                         <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
// //                           <Map className="w-3 h-3 text-primary" /> Interested Plot Size
// //                         </label>
// //                         <select
// //                           value={form.plotSize}
// //                           onChange={(e) => setForm((prev) => ({ ...prev, plotSize: e.target.value }))}
// //                           className="flex h-11 w-full border border-primary/20 bg-background/60 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-none text-white cursor-pointer"
// //                         >
// //                           <option value="120 Sq. Yards">140 Sq. Yards</option>
// //                           <option value="120 Sq. Yards">160 Sq. Yards</option>
// //                           <option value="120 Sq. Yards">190 Sq. Yards</option>
// //                           <option value="160 Sq. Yards">392 Sq. Yards</option>
// //                         </select>
// //                       </div>
// //                     </div>

// //                     <div className="space-y-1">
// //                       <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Message (Optional)</label>
// //                       <Textarea
// //                         placeholder="Write any specific requirements..."
// //                         value={form.message}
// //                         onChange={handleInputChange("message")}
// //                         className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none text-sm resize-none"
// //                         rows={2}
// //                       />
// //                     </div>

// //                     <div className="flex items-start gap-2 pt-1">
// //                       <input
// //                         type="checkbox"
// //                         id="authorize"
// //                         checked={form.authorized}
// //                         onChange={(e) => handleCheckboxChange(e.target.checked)}
// //                         className="mt-1 accent-primary rounded-none cursor-pointer"
// //                         required
// //                       />
// //                       <label htmlFor="authorize" className="text-[10px] text-muted-foreground cursor-pointer select-none leading-relaxed">
// //                         I authorize My City Infra to contact me regarding this project.
// //                       </label>
// //                     </div>

// //                     <Button
// //                       type="submit"
// //                       className="w-full bg-primary hover:bg-primary/95 text-black font-bold h-12 rounded-none uppercase tracking-widest text-xs btn-glow mt-4"
// //                     >
// //                       {formType === 'book-visit' ? 'Book Site Visit' : 'Get Details'}
// //                     </Button>
// //                   </form>
// //                 </>
// //               ) : (
// //                 <motion.div
// //                   initial={{ opacity: 0, scale: 0.92 }}
// //                   animate={{ opacity: 1, scale: 1 }}
// //                   className="text-center py-12 flex flex-col items-center justify-center"
// //                 >
// //                   <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/40 flex items-center justify-center mb-6 text-primary">
// //                     <Check className="w-8 h-8 stroke-[2.5]" />
// //                   </div>
// //                   <h3 className="text-3xl font-serif text-white mb-3">Thank You!</h3>
// //                   <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
// //                     {formType === 'book-visit'
// //                       ? 'Your request has been registered. Our dedicated sales tour team will call you shortly to coordinate your site visit.'
// //                       : 'Your registration is successful. Our executive will reach out to you with details.'}
// //                   </p>

// //                   <div className="mt-8 flex items-center gap-1.5 text-xs text-primary/80 border border-primary/10 bg-secondary/15 px-4 py-2">
// //                     <ShieldCheck className="w-4 h-4 text-primary" />
// //                     <span>{formType === 'book-visit' ? 'Booking Confirmed' : 'Registration Confirmed'}</span>
// //                   </div>
// //                 </motion.div>
// //               )}
// //             </div>
// //           </motion.div>
// //         </motion.div>
// //       )}
// //     </AnimatePresence>
// //   );
// // }

// import { useCallback, useEffect, useRef, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { X, Calendar, Clock, Users, Check, ShieldCheck, Sparkles, Map } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useThrottledScroll } from "@/hooks/use-throttled-scroll";
// import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";

// // Carousel images
// const projectPhotos = [
//   "/hero.png",
//   "/aerial.png",
//   "/park.png",
//   "/clubhouse.png"
// ];

// const SHOW_INTERVAL_MS = 30000; // popup re-appears every 30 seconds
// const REOPEN_COOLDOWN_MS = 15000; // small cooldown so it can't double-fire
// const SCROLL_TRIGGER_DEPTH = 0.5; // 50% scroll depth
// const SESSION_KEY_CONVERTED = "nidhi_avenue_converted"; // user submitted the form this session

// // ---------------------------------------------------------------------------
// // Module-level lock. This is shared by EVERY instance of this component that
// // exists in the page (even if the component accidentally gets rendered more
// // than once, e.g. in a layout + a page). Without this, two instances could
// // each independently decide "nothing is open, I'll open" in the same tick
// // and you'd see two popups stacked on top of each other. Because this lives
// // outside the component, all instances read/write the exact same boolean.
// // ---------------------------------------------------------------------------
// let globalPopupOpenLock = false;

// function hasUserConverted() {
//   try {
//     return sessionStorage.getItem(SESSION_KEY_CONVERTED) === "true";
//   } catch {
//     return false;
//   }
// }

// export default function LaunchOfferPopup() {
//   const [open, setOpen] = useState(false);
//   const [formType, setFormType] = useState<'book-visit' | 'register'>('book-visit');
//   const [submitted, setSubmitted] = useState(false);
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [form, setForm] = useState({
//     fullName: "",
//     phone: "",
//     email: "",
//     visitDate: "",
//     visitTime: "",
//     numVisitors: "1",
//     plotSize: "120 Sq. Yards",
//     message: "",
//     authorized: true
//   });

//   const hasSubmitted = useRef(false);
//   const lastShownAt = useRef<number>(0);

//   // Restore "already submitted" state on mount so a page refresh after
//   // converting doesn't bring the popup back this session.
//   useEffect(() => {
//     if (hasUserConverted()) {
//       hasSubmitted.current = true;
//     }
//   }, []);

//   // Single funnel every trigger (interval / scroll / exit-intent / CTA)
//   // goes through. This is the ONLY place that is allowed to call setOpen(true),
//   // so there is exactly one decision point and no way for two triggers to
//   // race each other into opening two popups at once.
//   const attemptOpen = useCallback((type: 'book-visit' | 'register' = 'book-visit') => {
//     if (hasSubmitted.current || hasUserConverted()) return;
//     if (globalPopupOpenLock) return; // something (this instance or another) is already open

//     const now = Date.now();
//     if (lastShownAt.current && now - lastShownAt.current < REOPEN_COOLDOWN_MS) return;

//     globalPopupOpenLock = true;
//     lastShownAt.current = now;

//     setFormType(type);
//     setOpen(true);
//   }, []);

//   // Slide rotation
//   useEffect(() => {
//     if (!open) return;
//     const interval = setInterval(() => {
//       setActiveSlide((prev) => (prev === projectPhotos.length - 1 ? 0 : prev + 1));
//     }, 20000);
//     return () => clearInterval(interval);
//   }, [open]);

//   // Scroll trigger (50% scroll depth) - throttled to one check per animation
//   // frame. Always enabled; attemptOpen's own guards (lock/cooldown/submitted)
//   // decide whether it actually opens anything.
//   useThrottledScroll(() => {
//     if (hasSubmitted.current || hasUserConverted()) return;
//     const scrolled = window.scrollY;
//     const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
//     if (maxScroll > 0 && scrolled / maxScroll >= SCROLL_TRIGGER_DEPTH) {
//       attemptOpen('book-visit');
//     }
//   }, true);

//   // Repeating 30s timer + exit-intent + explicit CTA-triggered open, all
//   // funneled through attemptOpen so none of them can ever stack a second
//   // popup on top of an already-open one.
//   useEffect(() => {
//     const intervalTimer = setInterval(() => {
//       attemptOpen('book-visit');
//     }, SHOW_INTERVAL_MS);

//     const handleMouseLeave = (e: MouseEvent) => {
//       if (e.clientY < 30) {
//         attemptOpen('book-visit');
//       }
//     };
//     document.addEventListener("mouseleave", handleMouseLeave);

//     const handleExplicitOpen = (e: Event) => {
//       const customEvent = e as CustomEvent;
//       const type = customEvent.detail?.type || 'book-visit';
//       attemptOpen(type);
//     };
//     window.addEventListener("open-popup", handleExplicitOpen as EventListener);

//     return () => {
//       clearInterval(intervalTimer);
//       document.removeEventListener("mouseleave", handleMouseLeave);
//       window.removeEventListener("open-popup", handleExplicitOpen as EventListener);
//     };
//   }, [attemptOpen]);

//   // Disable background page scrolling while the popup is open.
//   useBodyScrollLock(open);

//   const close = () => {
//     setOpen(false);
//     globalPopupOpenLock = false;
//     // It'll come back on the next 30s tick, scroll trigger, or exit-intent -
//     // unless the user has submitted the form.
//   };

//   const handleInputChange = (field: keyof typeof form) => (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     setForm((prev) => ({ ...prev, [field]: e.target.value }));
//   };

//   const handleCheckboxChange = (checked: boolean) => {
//     setForm((prev) => ({ ...prev, authorized: checked }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setSubmitted(true);
//     hasSubmitted.current = true;
//     try {
//       sessionStorage.setItem(SESSION_KEY_CONVERTED, "true");
//     } catch {
//       // sessionStorage unavailable (e.g. SSR/private mode) - hasSubmitted ref still blocks reopening this session
//     }

//     // Auto close after 3 seconds
//     setTimeout(() => {
//       setOpen(false);
//       globalPopupOpenLock = false;
//     }, 3000);
//   };

//   return (
//     <AnimatePresence>
//       {open && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
//         >
//           {/* Backdrop overlay click */}
//           <div className="absolute inset-0" onClick={close} />

//           <motion.div
//             initial={{ opacity: 0, scale: 0.95, y: 15 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.95, y: 10 }}
//             transition={{ duration: 0.4, ease: "easeOut" }}
//             className="popup-glass border border-primary/25 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative w-full max-w-4xl max-h-[94dvh] sm:max-h-[92dvh] flex flex-col md:flex-row popup-no-scrollbar"
//           >
//             {/* Close action */}
//             <button
//               onClick={close}
//               className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-primary/30 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary transition-colors bg-black/60 shrink-0"
//               aria-label="Close dialog"
//             >
//               <X className="w-4 h-4" />
//             </button>

//             {/* Left Side: Static Photo (Hidden on Mobile) */}
//             <div className="hidden md:block md:w-[42%] relative overflow-hidden bg-black/40 border-r border-primary/10">
//               <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/30 to-black/50"></div>

//               <img
//                 src={formType === 'book-visit' ? '/aerial.png' : '/hero.png'}
//                 alt={formType === 'book-visit' ? 'Nidhi Avenue Project Master Plan Layout' : 'Nidhi Avenue Luxury Entrance'}
//                 className="absolute inset-0 w-full h-full object-cover"
//               />

//               {/* Side content details */}
//               <div className="absolute inset-x-6 top-8 z-20">
//                 <span className="inline-flex items-center gap-1 px-3 py-1 border border-primary/40 bg-black/60 backdrop-blur-sm text-[10px] font-bold text-primary uppercase tracking-widest rounded-full mb-3">
//                   <Sparkles className="w-3 h-3 text-primary animate-pulse" />
//                   Limited Units
//                 </span>
//                 <h4 className="text-2xl font-serif text-white leading-tight font-medium">
//                   {formType === 'book-visit' ? 'Nidhi Avenue Layout Map' : 'Nidhi Avenue Villa Plots'}
//                 </h4>
//                 <p className="text-xs text-primary/80 tracking-widest uppercase font-medium mt-1">
//                   Bahadurpet, Alair
//                 </p>
//               </div>

//               <div className="absolute inset-x-6 bottom-16 z-20">
//                 <p className="text-sm font-serif italic text-white/95 leading-relaxed">
//                   {formType === 'book-visit'
//                     ? "Explore our TS RERA approved layout map featuring 30ft wide internal blacktop roads and elite clubhouse amenities."
//                     : "Secure your family's future with premium residential open plots alongside Hyderabad-Warangal corridor."}
//                 </p>
//               </div>
//             </div>

//             {/* Right Side: Booking Form */}
//             <div className="w-full md:w-[58%] min-h-0 p-5 xs:p-6 sm:p-8 md:p-10 flex flex-col justify-start overflow-y-auto max-h-[94dvh] sm:max-h-[92dvh] popup-no-scrollbar">
//               {!submitted ? (
//                 <>
//                   <div className="mb-5 sm:mb-6 pr-9 sm:pr-10">
//                     <span className="text-[10px] tracking-widest uppercase font-bold text-primary">
//                       {formType === 'book-visit' ? 'Schedule Visit' : 'Exclusive Access'}
//                     </span>
//                     <h3 className="text-xl xs:text-2xl sm:text-3xl font-serif text-white leading-tight mt-1">
//                       {formType === 'book-visit' ? 'Book Site Visit' : 'Get Details'}
//                     </h3>
//                     <p className="text-xs text-muted-foreground mt-1">
//                       {formType === 'book-visit'
//                         ? 'Arrange a complimentary guided tour to Nidhi Avenue.'
//                         : 'Register your details to get brochure, pricing, and availability.'}
//                     </p>
//                   </div>

//                   <form className="space-y-3.5 sm:space-y-4" onSubmit={handleSubmit}>
//                     <div className="space-y-1">
//                       <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Full Name</label>
//                       <Input
//                         required
//                         placeholder="Enter your name"
//                         value={form.fullName}
//                         onChange={handleInputChange("fullName")}
//                         className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm"
//                       />
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <div className="space-y-1">
//                         <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Phone Number</label>
//                         <Input
//                           required
//                           type="tel"
//                           placeholder="Phone number"
//                           value={form.phone}
//                           onChange={handleInputChange("phone")}
//                           className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm"
//                         />
//                       </div>
//                       <div className="space-y-1">
//                         <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Email Address</label>
//                         <Input
//                           required
//                           type="email"
//                           placeholder="john@example.com"
//                           value={form.email}
//                           onChange={handleInputChange("email")}
//                           className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm"
//                         />
//                       </div>
//                     </div>

//                     {formType === 'book-visit' && (
//                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div className="space-y-1">
//                           <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
//                             <Calendar className="w-3 h-3 text-primary" /> Date
//                           </label>
//                           <Input
//                             required
//                             type="date"
//                             value={form.visitDate}
//                             onChange={handleInputChange("visitDate")}
//                             className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm text-white"
//                           />
//                         </div>
//                         <div className="space-y-1">
//                           <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
//                             <Clock className="w-3 h-3 text-primary" /> Time
//                           </label>
//                           <Input
//                             required
//                             type="time"
//                             value={form.visitTime}
//                             onChange={handleInputChange("visitTime")}
//                             className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm text-white"
//                           />
//                         </div>
//                       </div>
//                     )}

//                     <div className={formType === 'book-visit' ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "w-full"}>
//                       {formType === 'book-visit' && (
//                         <div className="space-y-1">
//                           <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
//                             <Users className="w-3 h-3 text-primary" /> Visitors
//                           </label>
//                           <select
//                             value={form.numVisitors}
//                             onChange={(e) => setForm((prev) => ({ ...prev, numVisitors: e.target.value }))}
//                             className="flex h-11 w-full border border-primary/20 bg-background/60 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-none text-white cursor-pointer"
//                           >
//                             <option value="1">1 Person</option>
//                             <option value="2">2 Persons</option>
//                             <option value="3">3 Persons</option>
//                             <option value="4">4+ Persons</option>
//                           </select>
//                         </div>
//                       )}
//                       <div className="space-y-1">
//                         <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
//                           <Map className="w-3 h-3 text-primary" /> Interested Plot Size
//                         </label>
//                         <select
//                           value={form.plotSize}
//                           onChange={(e) => setForm((prev) => ({ ...prev, plotSize: e.target.value }))}
//                           className="flex h-11 w-full border border-primary/20 bg-background/60 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-none text-white cursor-pointer"
//                         >
//                           <option value="140 Sq. Yards">140 Sq. Yards</option>
//                           <option value="160 Sq. Yards">160 Sq. Yards</option>
//                           <option value="190 Sq. Yards">190 Sq. Yards</option>
//                           <option value="392 Sq. Yards">392 Sq. Yards</option>
//                         </select>
//                       </div>
//                     </div>

//                     <div className="space-y-1">
//                       <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Message (Optional)</label>
//                       <Textarea
//                         placeholder="Write any specific requirements..."
//                         value={form.message}
//                         onChange={handleInputChange("message")}
//                         className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none text-sm resize-none"
//                         rows={2}
//                       />
//                     </div>

//                     <div className="flex items-start gap-2 pt-1">
//                       <input
//                         type="checkbox"
//                         id="authorize"
//                         checked={form.authorized}
//                         onChange={(e) => handleCheckboxChange(e.target.checked)}
//                         className="mt-1 accent-primary rounded-none cursor-pointer"
//                         required
//                       />
//                       <label htmlFor="authorize" className="text-[10px] text-muted-foreground cursor-pointer select-none leading-relaxed">
//                         I authorize My City Infra to contact me regarding this project.
//                       </label>
//                     </div>

//                     <Button
//                       type="submit"
//                       className="w-full bg-primary hover:bg-primary/95 text-black font-bold h-12 rounded-none uppercase tracking-widest text-xs btn-glow mt-4"
//                     >
//                       {formType === 'book-visit' ? 'Book Site Visit' : 'Get Details'}
//                     </Button>
//                   </form>
//                 </>
//               ) : (
//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.92 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   className="text-center py-12 flex flex-col items-center justify-center"
//                 >
//                   <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/40 flex items-center justify-center mb-6 text-primary">
//                     <Check className="w-8 h-8 stroke-[2.5]" />
//                   </div>
//                   <h3 className="text-3xl font-serif text-white mb-3">Thank You!</h3>
//                   <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
//                     {formType === 'book-visit'
//                       ? 'Your request has been registered. Our dedicated sales tour team will call you shortly to coordinate your site visit.'
//                       : 'Your registration is successful. Our executive will reach out to you with details.'}
//                   </p>

//                   <div className="mt-8 flex items-center gap-1.5 text-xs text-primary/80 border border-primary/10 bg-secondary/15 px-4 py-2">
//                     <ShieldCheck className="w-4 h-4 text-primary" />
//                     <span>{formType === 'book-visit' ? 'Booking Confirmed' : 'Registration Confirmed'}</span>
//                   </div>
//                 </motion.div>
//               )}
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }


import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Calendar, Clock, Users, Check, ShieldCheck, Sparkles, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useThrottledScroll } from "@/hooks/use-throttled-scroll";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
 
// Carousel images
const projectPhotos = [
  "/hero.png",
  "/aerial.png",
  "/park.png",
  "/clubhouse.png"
];
 
const SHOW_INTERVAL_MS = 30000; // popup re-appears every 30 seconds
const REOPEN_COOLDOWN_MS = 15000; // small cooldown so it can't double-fire
const SCROLL_TRIGGER_DEPTH = 0.5; // 50% scroll depth
const SESSION_KEY_CONVERTED = "nidhi_avenue_converted"; // user submitted the form this session
 
// ---------------------------------------------------------------------------
// Module-level lock. This is shared by EVERY instance of this component that
// exists in the page (even if the component accidentally gets rendered more
// than once, e.g. in a layout + a page). Without this, two instances could
// each independently decide "nothing is open, I'll open" in the same tick
// and you'd see two popups stacked on top of each other. Because this lives
// outside the component, all instances read/write the exact same boolean.
// ---------------------------------------------------------------------------
let globalPopupOpenLock = false;
 
function hasUserConverted() {
  try {
    return sessionStorage.getItem(SESSION_KEY_CONVERTED) === "true";
  } catch {
    return false;
  }
}
 
export default function LaunchOfferPopup() {
  const [open, setOpen] = useState(false);
  const [formType, setFormType] = useState<'book-visit' | 'register'>('book-visit');
  const [submitted, setSubmitted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    visitDate: "",
    visitTime: "",
    numVisitors: "1",
    plotSize: "120 Sq. Yards",
    message: "",
    authorized: true
  });
 
  const hasSubmitted = useRef(false);
  const lastShownAt = useRef<number>(0);
 
  // Restore "already submitted" state on mount so a page refresh after
  // converting doesn't bring the popup back this session.
  useEffect(() => {
    if (hasUserConverted()) {
      hasSubmitted.current = true;
    }
  }, []);
 
  // Single funnel every trigger (interval / scroll / exit-intent / CTA)
  // goes through. This is the ONLY place that is allowed to call setOpen(true),
  // so there is exactly one decision point and no way for two triggers to
  // race each other into opening two popups at once.
  const attemptOpen = useCallback((type: 'book-visit' | 'register' = 'book-visit') => {
    if (hasSubmitted.current || hasUserConverted()) return;
    if (globalPopupOpenLock) return; // something (this instance or another) is already open
 
    const now = Date.now();
    if (lastShownAt.current && now - lastShownAt.current < REOPEN_COOLDOWN_MS) return;
 
    globalPopupOpenLock = true;
    lastShownAt.current = now;
 
    setFormType(type);
    setOpen(true);
  }, []);
 
  // Slide rotation
  useEffect(() => {
    if (!open) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev === projectPhotos.length - 1 ? 0 : prev + 1));
    }, 20000);
    return () => clearInterval(interval);
  }, [open]);
 
  // Scroll trigger (50% scroll depth) - throttled to one check per animation
  // frame. Always enabled; attemptOpen's own guards (lock/cooldown/submitted)
  // decide whether it actually opens anything.
  useThrottledScroll(() => {
    if (hasSubmitted.current || hasUserConverted()) return;
    const scrolled = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0 && scrolled / maxScroll >= SCROLL_TRIGGER_DEPTH) {
      attemptOpen('book-visit');
    }
  }, true);
 
  // Repeating 30s timer + exit-intent + explicit CTA-triggered open, all
  // funneled through attemptOpen so none of them can ever stack a second
  // popup on top of an already-open one.
  useEffect(() => {
    const intervalTimer = setInterval(() => {
      attemptOpen('book-visit');
    }, SHOW_INTERVAL_MS);
 
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 30) {
        attemptOpen('book-visit');
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
 
    const handleExplicitOpen = (e: Event) => {
      const customEvent = e as CustomEvent;
      const type = customEvent.detail?.type || 'book-visit';
      attemptOpen(type);
    };
    window.addEventListener("open-popup", handleExplicitOpen as EventListener);
 
    return () => {
      clearInterval(intervalTimer);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("open-popup", handleExplicitOpen as EventListener);
    };
  }, [attemptOpen]);
 
  // Disable background page scrolling while the popup is open.
  useBodyScrollLock(open);
 
  const close = () => {
    setOpen(false);
    globalPopupOpenLock = false;
    // It'll come back on the next 30s tick, scroll trigger, or exit-intent -
    // unless the user has submitted the form.
  };
 
  const handleInputChange = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };
 
  const handleCheckboxChange = (checked: boolean) => {
    setForm((prev) => ({ ...prev, authorized: checked }));
  };
 
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    hasSubmitted.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY_CONVERTED, "true");
    } catch {
      // sessionStorage unavailable (e.g. SSR/private mode) - hasSubmitted ref still blocks reopening this session
    }
 
    // Auto close after 3 seconds
    setTimeout(() => {
      setOpen(false);
      globalPopupOpenLock = false;
    }, 3000);
  };
 
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
        >
          {/* Backdrop overlay click */}
          <div className="absolute inset-0" onClick={close} />
 
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="popup-glass border border-primary/25 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl relative w-full max-w-4xl max-h-[94dvh] sm:max-h-[92dvh] flex flex-col md:flex-row popup-no-scrollbar"
          >
            {/* Close action */}
            <button
              onClick={close}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-primary/30 flex items-center justify-center text-white/70 hover:text-primary hover:border-primary transition-colors bg-black/60 shrink-0"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>
 
            {/* Left Side: Static Photo (Hidden on Mobile) */}
            <div className="hidden md:block md:w-[42%] relative overflow-hidden bg-black/40 border-r border-primary/10">
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/30 to-black/50"></div>
 
              <img
                src={formType === 'book-visit' ? '/aerial.png' : '/hero.png'}
                alt={formType === 'book-visit' ? 'Nidhi Avenue Project Master Plan Layout' : 'Nidhi Avenue Luxury Entrance'}
                className="absolute inset-0 w-full h-full object-cover"
              />
 
              {/* Side content details */}
              <div className="absolute inset-x-6 top-8 z-20">
                <span className="inline-flex items-center gap-1 px-3 py-1 border border-primary/40 bg-black/60 backdrop-blur-sm text-[10px] font-bold text-primary uppercase tracking-widest rounded-full mb-3">
                  <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                  Limited Units
                </span>
                <h4 className="text-2xl font-serif text-white leading-tight font-medium">
                  {formType === 'book-visit' ? 'Nidhi Avenue Layout Map' : 'Nidhi Avenue Villa Plots'}
                </h4>
                <p className="text-xs text-primary/80 tracking-widest uppercase font-medium mt-1">
                  Bahadurpet, Alair
                </p>
              </div>
 
              <div className="absolute inset-x-6 bottom-16 z-20">
                <p className="text-sm font-serif italic text-white/95 leading-relaxed">
                  {formType === 'book-visit'
                    ? "Explore our TG RERA approved layout map featuring 30ft wide internal blacktop roads and elite clubhouse amenities."
                    : "Secure your family's future with premium residential open plots alongside Hyderabad-Warangal corridor."}
                </p>
              </div>
            </div>
 
            {/* Right Side: Booking Form */}
            <div className="w-full md:w-[58%] min-h-0 p-5 xs:p-6 sm:p-8 md:p-10 flex flex-col justify-start overflow-y-auto max-h-[94dvh] sm:max-h-[92dvh] popup-no-scrollbar">
              {!submitted ? (
                <>
                  <div className="mb-5 sm:mb-6 pr-9 sm:pr-10">
                    <span className="text-[10px] tracking-widest uppercase font-bold text-primary">
                      {formType === 'book-visit' ? 'Schedule Visit' : 'Exclusive Access'}
                    </span>
                    <h3 className="text-xl xs:text-2xl sm:text-3xl font-serif text-white leading-tight mt-1">
                      {formType === 'book-visit' ? 'Book Site Visit' : 'Get Details'}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formType === 'book-visit'
                        ? 'Arrange a complimentary guided tour to Nidhi Avenue.'
                        : 'Register your details to get brochure, pricing, and availability.'}
                    </p>
                  </div>
 
                  <form className="space-y-3.5 sm:space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Full Name</label>
                      <Input
                        required
                        placeholder="Enter your name"
                        value={form.fullName}
                        onChange={handleInputChange("fullName")}
                        className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm"
                      />
                    </div>
 
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Phone Number</label>
                        <Input
                          required
                          type="tel"
                          placeholder="Phone number"
                          value={form.phone}
                          onChange={handleInputChange("phone")}
                          className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Email Address</label>
                        <Input
                          required
                          type="email"
                          placeholder="john@example.com"
                          value={form.email}
                          onChange={handleInputChange("email")}
                          className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm"
                        />
                      </div>
                    </div>
 
                    {formType === 'book-visit' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-primary" /> Date
                          </label>
                          <Input
                            required
                            type="date"
                            value={form.visitDate}
                            onChange={handleInputChange("visitDate")}
                            className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1">
                            <Clock className="w-3 h-3 text-primary" /> Time
                          </label>
                          <Input
                            required
                            type="time"
                            value={form.visitTime}
                            onChange={handleInputChange("visitTime")}
                            className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none h-11 text-sm text-white"
                          />
                        </div>
                      </div>
                    )}
 
                    {/* =====================================================
                        FIXED SECTION: Visitors + Plot Size row
                        - grid-cols-2 from the smallest screen (no more full-
                          width stacking that pushed things around at odd
                          widths); each column gets min-w-0 so its <select>
                          is allowed to shrink instead of overflowing into
                          the other column.
                        - Smaller gap, padding, icon, and font sizes on
                          mobile (scaling up at sm:) so both fields comfortably
                          fit side-by-side on narrow phones (320-400px) without
                          text/icons overlapping or getting cut off.
                        - Labels use `truncate` + `whitespace-nowrap` so a
                          long label never wraps under the icon and collides
                          with the select box below it.
                        ===================================================== */}
                    <div className={formType === 'book-visit' ? "grid grid-cols-2 gap-2.5 sm:gap-4" : "w-full"}>
                      {formType === 'book-visit' && (
                        <div className="space-y-1 min-w-0">
                          <label className="text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1 whitespace-nowrap truncate">
                            <Users className="w-3 h-3 text-primary shrink-0" /> Visitors
                          </label>
                          <select
                            value={form.numVisitors}
                            onChange={(e) => setForm((prev) => ({ ...prev, numVisitors: e.target.value }))}
                            className="flex h-11 w-full min-w-0 border border-primary/20 bg-background/60 px-2 sm:px-3 py-2 text-xs sm:text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-none text-white cursor-pointer truncate"
                          >
                            <option value="1">1 Person</option>
                            <option value="2">2 Persons</option>
                            <option value="3">3 Persons</option>
                            <option value="4">4+ Persons</option>
                          </select>
                        </div>
                      )}
                      <div className="space-y-1 min-w-0">
                        <label className="text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground font-semibold flex items-center gap-1 whitespace-nowrap truncate">
                          <Map className="w-3 h-3 text-primary shrink-0" /> Plot Size
                        </label>
                        <select
                          value={form.plotSize}
                          onChange={(e) => setForm((prev) => ({ ...prev, plotSize: e.target.value }))}
                         className="w-full min-w-0 h-8 sm:h-9 md:h-10 border border-primary/20 bg-background/60 px-2 text-[10px] sm:text-xs md:text-sm text-white rounded-none cursor-default appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                          // className="flex h-11 w-full min-w-0 border border-primary/20 bg-background/60 px-2 sm:px-3 py-2 text-xs sm:text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-none text-white cursor-pointer truncate"
                        >
                          <option value="140 Sq. Yards">140 Sq. Yards</option>
                          <option value="160 Sq. Yards">160 Sq. Yards</option>
                          <option value="190 Sq. Yards">190 Sq. Yards</option>
                          <option value="392 Sq. Yards">392 Sq. Yards</option>
                        </select>
                      </div>
                    </div>
                    {/* ===================================================== */}
 
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Message (Optional)</label>
                      <Textarea
                        placeholder="Write any specific requirements..."
                        value={form.message}
                        onChange={handleInputChange("message")}
                        className="bg-background/60 border-primary/20 focus-visible:ring-primary rounded-none text-sm resize-none"
                        rows={2}
                      />
                    </div>
 
                    <div className="flex items-start gap-2 pt-1">
                      <input
                        type="checkbox"
                        id="authorize"
                        checked={form.authorized}
                        onChange={(e) => handleCheckboxChange(e.target.checked)}
                        className="mt-1 accent-primary rounded-none cursor-pointer"
                        required
                      />
                      <label htmlFor="authorize" className="text-[10px] text-muted-foreground cursor-pointer select-none leading-relaxed">
                        I authorize My City Infra to contact me regarding this project.
                      </label>
                    </div>
 
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/95 text-black font-bold h-12 rounded-none uppercase tracking-widest text-xs btn-glow mt-4"
                    >
                      {formType === 'book-visit' ? 'Book Site Visit' : 'Get Details'}
                    </Button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/40 flex items-center justify-center mb-6 text-primary">
                    <Check className="w-8 h-8 stroke-[2.5]" />
                  </div>
                  <h3 className="text-3xl font-serif text-white mb-3">Thank You!</h3>
                  <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
                    {formType === 'book-visit'
                      ? 'Your request has been registered. Our dedicated sales tour team will call you shortly to coordinate your site visit.'
                      : 'Your registration is successful. Our executive will reach out to you with details.'}
                  </p>
 
                  <div className="mt-8 flex items-center gap-1.5 text-xs text-primary/80 border border-primary/10 bg-secondary/15 px-4 py-2">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    <span>{formType === 'book-visit' ? 'Booking Confirmed' : 'Registration Confirmed'}</span>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}