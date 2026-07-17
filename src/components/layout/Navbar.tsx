// import { motion } from "framer-motion";
// import { Link } from "wouter";
// import { Menu, X } from "lucide-react";
// import { useState } from "react";
// import { useThrottledScroll } from "@/hooks/use-throttled-scroll";

// export default function Navbar() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   useThrottledScroll(() => {
//     setIsScrolled((prev) => {
//       const next = window.scrollY > 50;
//       // Avoid a redundant state update (and re-render) when the value hasn't changed
//       return prev === next ? prev : next;
//     });
//   });

//   const navLinks = [
//     { name: "Home", href: "#home" },
//     { name: "Highlights", href: "#highlights" },
//     { name: "Amenities", href: "#premium-amenities" },
//     { name: "Gallery", href: "#gallery" },
//     { name: "Location", href: "#location" },
//     { name: "Contact", href: "#contact" },
//   ];

//   const scrollTo = (id: string) => {
//     setMobileMenuOpen(false);
//     document.getElementById(id.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <header 
//       className={`fixed top-0 w-full z-50 transition-all duration-500 ${
//         isScrolled ? "bg-background/90 backdrop-blur-md border-b border-primary/20 py-4" : "bg-transparent py-6"
//       }`}
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
//         {/* <Link href="/">
//           <span className="text-2xl font-serif text-white cursor-pointer select-none">
//             Nidhi <span className="text-primary italic">Avenue</span>
//           </span>
//         </Link> */}
//           <Link href="/">
//   <img
//     src="/my city infra.png" // Change this to your logo path
//     alt="My City Infra Developers"
//     className="h-20 w-auto cursor-pointer"
//   />
//    <span className="text-2xl font-serif text-white cursor-pointer select-none">
//             {/* Nidhi <span className="text-primary italic">Avenue</span>  */}
//             </span>
// </Link>
  



//         {/* Desktop Nav */}
//         <nav className="hidden md:flex gap-8">
//           {navLinks.map((link) => (
//             <button 
//               key={link.name}
//               onClick={() => scrollTo(link.href)}
//               className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors font-medium"
//             >
//               {link.name}
//             </button>
//           ))}
//         </nav>

//         {/* Mobile Nav Toggle */}
//         <button 
//           className="md:hidden text-white p-2.5 -mr-2.5"
//           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
//         >
//           {mobileMenuOpen ? <X /> : <Menu />}
//         </button>
//       </div>

//       {/* Mobile Nav Menu */}
//       {mobileMenuOpen && (
//         <motion.div 
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="absolute top-full left-0 w-full bg-background border-b border-primary/20 md:hidden"
//         >
//           <div className="flex flex-col p-6 gap-6">
//             {navLinks.map((link) => (
//               <button 
//                 key={link.name}
//                 onClick={() => scrollTo(link.href)}
//                 className="text-lg tracking-widest uppercase text-left text-muted-foreground hover:text-primary transition-colors"
//               >
//                 {link.name}
//               </button>
//             ))}
//           </div>
//         </motion.div>
//       )}
//     </header>
//   );
// }



import { motion } from "framer-motion";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useThrottledScroll } from "@/hooks/use-throttled-scroll";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useThrottledScroll(() => {
    setIsScrolled((prev) => {
      const next = window.scrollY > 50;
      // Avoid a redundant state update (and re-render) when the value hasn't changed
      return prev === next ? prev : next;
    });
  });

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Highlights", href: "#highlights" },
    { name: "Amenities", href: "#premium-amenities" },
    { name: "Gallery", href: "#gallery" },
    { name: "Location", href: "#location" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-background/90 backdrop-blur-md border-b border-primary/20 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link href="/">
          <img
            src="/my city infra.png" // Change this to your logo path
            alt="My City Infra Developers"
            className="h-17 w-22 cursor-pointer"
          />
          <span className="text-2xl font-serif text-white cursor-pointer select-none">
            {/* Nidhi <span className="text-primary italic">Avenue</span> */}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button 
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              {link.name}
            </button>
          ))}

          {/* Register Button */}
          <button
            onClick={() => scrollTo("#contact")}
            className="text-sm tracking-widest uppercase font-semibold px-6 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
             Book Site Visit
          </button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-white p-2.5 -mr-2.5"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-background border-b border-primary/20 md:hidden"
        >
          <div className="flex flex-col p-6 gap-6">
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-lg tracking-widest uppercase text-left text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}

            {/* Register Button */}
            <button
              onClick={() => scrollTo("#contact")}
              className="text-lg tracking-widest uppercase font-semibold px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-center"
            >
              Register Here
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
