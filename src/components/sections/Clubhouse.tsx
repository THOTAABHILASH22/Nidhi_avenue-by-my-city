import { motion } from "framer-motion";

export default function Clubhouse() {
  return (
    <section id="clubhouse" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-primary/20 p-2">
              <img 
                src="/clubhouse.png" 
                alt="Exclusive Clubhouse at Nidhi Avenue" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-primary/30 z-[-1]"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
            <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Resort Living</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
              3BHK Resort with <span className="italic text-primary">150 Members Party Hall</span>
            </h3>
            
            <p className="text-lg text-muted-foreground font-light mb-10">
              Experience the pinnacle of luxury with our state-of-the-art clubhouse. Designed for the elite few, it offers a sanctuary of relaxation and recreation right at your doorstep.
            </p>

            <ul className="space-y-6">
              {[
                { title: "Infinity Swimming Pool", desc: "Temperature-controlled pool with deck lounges" },
                { title: "Fully Equipped Gymnasium", desc: "Modern fitness center with personal trainers available" },
                { title: "Indoor Games & Lounge", desc: "Billiards, table tennis, and a premium reading lounge" },
                { title: "Banquet Hall", desc: "Elegant spaces for your private celebrations" }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div>
                  <div>
                    <h4 className="text-white font-medium mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
