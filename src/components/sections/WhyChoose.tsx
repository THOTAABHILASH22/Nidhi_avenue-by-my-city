import { motion } from "framer-motion";
import { TrendingUp, FileCheck, Building2, MapPin } from "lucide-react";

export default function WhyChoose() {
  const reasons = [
    {
      icon: TrendingUp,
      title: "High Appreciation",
      desc: "Located in the rapidly developing Alair-Yadagirigutta corridor, ensuring exceptional return on investment over the next 5 years."
    },
    {
      icon: FileCheck,
      title: "100% Clear Titles",
      desc: "DTCP approved and RERA registered. Transparent documentation with zero legal ambiguities."
    },
    {
      icon: MapPin,
      title: "Strategic Location",
      desc: "Prime connectivity to Warangal Highway and upcoming regional ring road developments."
    },
    {
      icon: Building2,
      title: "Trusted Developer",
      desc: "Backed by My City Infra's legacy of delivering premium projects on time with uncompromising quality."
    }
  ];

  return (
    <section id="why-choose" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Secure Living</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-white">Gated Community <span className="italic text-primary">Advantage</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex gap-6"
              >
                <div className="w-16 h-16 shrink-0 rounded-none border border-primary/30 bg-card flex items-center justify-center text-primary">
                  <Icon className="w-8 h-8 stroke-[1.5]" />
                </div>
                <div>
                  <h4 className="text-xl font-serif text-white mb-3">{reason.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{reason.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
