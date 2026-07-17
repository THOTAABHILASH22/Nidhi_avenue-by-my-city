import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Calendar, Trophy, HeartHandshake } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

function Counter({ value, suffix = "", durationMs = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isInView) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / durationMs, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, value, durationMs]);

  return (
    <span ref={ref} className="font-serif">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const statsList = [
    {
      icon: Users,
      value: 100,
      suffix: "+",
      label: "Happy Customers",
      desc: "Delivering trust and secure plotting investments"
    },
    {
      icon: Calendar,
      value: 3,
      suffix: "+",
      label: "Years Experience",
      desc: "Legacy of excellence in real estate development"
    },
    {
      icon: Trophy,
      value: 5,
      suffix: "+",
      label: "Projects Delivered",
      desc: "Premium residential ventures across prime corridors"
    },
    {
      icon: HeartHandshake,
      value: 100,
      suffix: "%",
      label: "Customer Satisfaction",
      desc: "Committed to transparent and secure documentation"
    }
  ];

  return (
    <section id="stats" className="py-16 bg-[#101311] relative overflow-hidden border-y border-primary/10">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-6 border border-primary/10 bg-background/40 backdrop-blur-sm relative group hover:border-primary/30 transition-all duration-300"
              >
                {/* Accent line on hover */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-500"></div>
                
                <div className="w-12 h-12 rounded-full border border-primary/20 bg-secondary/20 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>
                
                <h4 className="text-4xl sm:text-5xl font-serif text-primary mb-2 flex items-center justify-center font-bold">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </h4>
                
                <p className="text-white text-base font-serif tracking-wide mb-1 font-medium">
                  {stat.label}
                </p>
                
                <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
