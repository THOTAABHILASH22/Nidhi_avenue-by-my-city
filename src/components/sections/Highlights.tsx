import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  FileCheck, 
  Milestone, 
  Gamepad2, 
  Footprints, 
  Lightbulb, 
  Droplet, 
  Droplets, 
  Trees, 
  DoorOpen, 
  PenTool, 
  Scale, 
  ShieldAlert 
} from "lucide-react";

const highlightsList = [
  { icon: ShieldCheck, title: "DTCP Approved", desc: "Approved layout ready for immediate construction" },
  { icon: FileCheck, title: "TG RERA Approved", desc: "100% compliant with TG RERA guidelines" },
  { icon: Milestone, title: "30ft Wide Roads", desc: "Wide cement concrete blacktop internal roads" },
  { icon: Gamepad2, title: "Sports & Play Area", desc: "Dedicated zone for sports, recreation, and play" },
  { icon: Footprints, title: "Pathways with Tiles", desc: "Beautifully tiled jogging and pedestrian tracks" },
  { icon: Lightbulb, title: "Street Lights", desc: "Energy-efficient street lighting across the venture" },
  { icon: Droplet, title: "Underground Drainage", desc: "Modern, hygienic underground sewer systems" },
  { icon: Droplets, title: "Water Line", desc: "Dedicated water pipe connection for every single plot" },
  { icon: Trees, title: "Avenue Plantation", desc: "Aesthetic tree-lined avenues and green landscaping" },
  { icon: DoorOpen, title: "Grand Entrance", desc: "Luxurious entrance archway with security cabins" },
  { icon: PenTool, title: "Spot Registration", desc: "Immediate spot registration options upon booking" },
  { icon: Scale, title: "Clear Title", desc: "100% legally clear title with hassle-free ownership" },
  { icon: ShieldAlert, title: "24×7 Security", desc: "CCTV-guarded security gates and round-the-clock safety" },
];

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Venture Features</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-white">
            Project <span className="italic text-primary">Highlights</span>
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Crafted for an elevated living experience, Nidhi Avenue brings you a highly-refined environment with premium infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {highlightsList.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="amenity-card-border group p-6 border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.5)] rounded-none"
              >
                <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center mb-4 bg-secondary/20 group-hover:bg-primary/10 transition-colors duration-500 text-primary">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>
                <h4 className="text-base sm:text-lg font-serif text-white mb-1.5 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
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
