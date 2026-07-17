import { motion } from "framer-motion";
import {
  Home as HomeIcon,
  Landmark,
  PartyPopper,
  Waves,
  Dumbbell,
  Baby,
  Trees,
  Milestone,
  Droplet,
  ShieldCheck,
  Car,
  Footprints,
  Gamepad2,
  Trophy,
} from "lucide-react";

// New premium lifestyle amenities added below the existing Highlights section.
// Reuses the site's existing dark / gold / forest-green theme tokens only.
const premiumAmenities = [
  { icon: HomeIcon, title: "Premium 3BHK Resort Villa", desc: "A signature villa styled clubhouse residence" },
  { icon: Landmark, title: "Elegant Club House", desc: "A refined space for community living" },
  { icon: PartyPopper, title: "150 Member Party Hall", desc: "Host celebrations in luxury" },
  { icon: Waves, title: "Swimming Pool", desc: "Resort-style pool for relaxation" },
  { icon: Dumbbell, title: "Modern Gym", desc: "State of the art fitness equipment" },
  { icon: Baby, title: "Children's Play Area", desc: "Safe, joyful spaces for the little ones" },
  { icon: Trees, title: "Landscaped Gardens", desc: "Manicured green spaces throughout" },
  { icon: Milestone, title: "30ft Wide Roads", desc: "Wide, smooth roads across the venture" },
  { icon: Footprints, title: "Walking Track", desc: "Dedicated tiled tracks for morning & evening walks" },
  { icon: Gamepad2, title: "Indoor Games", desc: "Table tennis, carrom, board games, and more" },
  { icon: Trophy, title: "Box Cricket", desc: "Dedicated enclosed court for safe, fun cricket matches" },
  { icon: Droplet, title: "Water Connection", desc: "Reliable, well-planned water supply" },
  { icon: ShieldCheck, title: "24x7 Security", desc: "Round the clock guarded surveillance" },
  { icon: Car, title: "Visitor Parking", desc: "Dedicated parking for your guests" },
];

export default function PremiumAmenities() {
  return (
    <section id="premium-amenities" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-secondary/20 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Beyond The Plot</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-white">
            Luxury Lifestyle <span className="italic text-primary">Amenities</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {premiumAmenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="amenity-card-border group p-8 rounded-lg border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)]"
              >
                <div className="w-14 h-14 rounded-full border border-primary/30 flex items-center justify-center mb-6 bg-secondary/30 group-hover:bg-primary/10 transition-colors duration-500">
                  <Icon className="w-6 h-6 text-primary stroke-[1.5]" />
                </div>
                <h4 className="text-lg font-serif text-white mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
