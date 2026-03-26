import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AnimatedLabel } from "@/components/animated-text";

const clients = [
  { name: "IBM", initials: "IBM" },
  { name: "Infosys", initials: "INF" },
  { name: "TCS", initials: "TCS" },
  { name: "Wipro", initials: "WIP" },
  { name: "Capgemini", initials: "CAP" },
  { name: "Accenture", initials: "ACC" },
  { name: "Cognizant", initials: "COG" },
  { name: "HCL Tech", initials: "HCL" },
];

export function ClientsSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  return (
    <section
      className="py-16 bg-gradient-to-r from-primary/5 via-background to-accent/5 overflow-hidden"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <AnimatedLabel text="TRUSTED BY INDUSTRY LEADERS" className="mb-4" />
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="flex"
        >
          <motion.div
            animate={{ x: [0, -1920] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-8 pr-8"
          >
            {[...clients, ...clients, ...clients].map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 w-48 h-24 rounded-xl bg-card border border-border/50 flex items-center justify-center group hover-elevate"
              >
                <div className="text-center">
                  <span className="text-2xl font-bold text-muted-foreground group-hover:text-primary transition-colors">
                    {client.initials}
                  </span>
                  <p className="text-xs text-muted-foreground/60 mt-1">{client.name}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
