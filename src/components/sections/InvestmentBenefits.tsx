 import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Building, 
  MapPin, 
  ShieldCheck, 
  Leaf, 
  Wind, 
  Lock, 
  FileCheck 
} from "lucide-react";

export default function InvestmentBenefits() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "High Appreciation",
      desc: "Fastest growing corridor near Yadadri and the NH-163 highway guarantees double-digit annual land appreciation."
    },
    {
      icon: Building,
      title: "Future Infrastructure",
      desc: "Close proximity to the Regional Ring Road (RRR) and industrial projects ensures massive civic transformation."
    },
    {
      icon: MapPin,
      title: "Growing Location",
      desc: "Alair's strategic placement between Hyderabad & Warangal creates a highly-desirable suburban growth hub."
    },
    {
      icon: ShieldCheck,
      title: "Secure Investment",
      desc: "DTCP and TG RERA approvals ensure 100% legal safety, transparent clear titles, and complete peace of mind."
    },
    {
      icon: Leaf,
      title: "Peaceful Living",
      desc: "Surround yourself with nature, landscaped parks, and calm open spaces away from heavy urban chaos."
    },
    {
      icon: Wind,
      title: "Pollution-Free Environment",
      desc: "Enjoy pristine, fresh air and lush greenery in a master-planned community designed for healthy living."
    },
    {
      icon: Lock,
      title: "24×7 Security",
      desc: "Guarded gates, fully fenced layout, and CCTV surveillance ensure the security of your family and asset."
    },
    {
      icon: FileCheck,
      title: "DTCP + TG RERA Approved",
      desc: "Fully processed approvals, standard layouts, and immediate plot ownership spot registrations."
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Wealth Creation</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-white">
            Investment <span className="italic text-primary">Benefits</span>
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Investing in Nidhi Avenue is a gateway to long-term wealth, safety, and a premium quality of life. Discover why leading investors choose us.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group p-6 border border-border bg-background hover:bg-secondary/35 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] relative overflow-hidden"
              >
                {/* Golden top bar hover animation */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>

                <div className="w-12 h-12 rounded-full border border-primary/20 bg-secondary/30 flex items-center justify-center mb-5 text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-500">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <h4 className="text-lg font-serif text-white mb-2 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
 