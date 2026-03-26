import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, FileSearch, Rocket, ArrowRight } from "lucide-react";
import { AnimatedLabel, AnimatedHeading } from "@/components/animated-text";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Consulting And Market Research",
    description:
      "Lay the foundation for digital success with our expert consulting and market research services, setting the stage for effective strategies and impactful outcomes.",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Detailed Project Planning",
    description:
      "Navigate your digital journey with precision through our detailed project planning tailored to unlock your business's full online potential.",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Kick-Start A Successful Project!",
    description:
      "Embark on the path to success as we kick-start your project with confidence, executing meticulously planned strategies to achieve your digital objectives.",
    gradient: "from-orange-500 to-red-400",
  },
];

export function ProcessSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-24 md:py-32 bg-background" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimatedLabel text="HOW IT WORKS" className="mb-4" />
          <AnimatedHeading
            text="Smart And Effective Digital Marketing Solution"
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="max-w-3xl mx-auto text-lg text-muted-foreground"
          >
            Beyond merely running ads, our digital solutions are meticulously crafted to propel 
            businesses toward tangible growth in sales, customer acquisition, and brand recognition.
          </motion.p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-transparent hidden lg:block" />

          <div className="space-y-12 lg:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={`flex-1 ${index % 2 === 1 ? "lg:text-right" : ""}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-card rounded-2xl p-8 border border-border/50 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-accent/5 rounded-bl-full" />
                    
                    <div className="relative">
                      <span className="text-sm font-semibold text-primary tracking-wider uppercase mb-2 block">
                        Step {step.number}
                      </span>
                      <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className={`relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg`}
                >
                  <step.icon className="w-10 h-10 text-white" />
                  <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 blur-xl opacity-50" />
                </motion.div>

                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-white font-medium"
            onClick={() => {
              const element = document.querySelector("#contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            data-testid="button-start-project"
          >
            Start Your Project Today
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
