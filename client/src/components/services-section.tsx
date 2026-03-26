import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  MousePointerClick,
  Share2,
  Search,
  Mail,
  Globe,
  Smartphone,
  Code2,
  Shield,
  ArrowRight,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { AnimatedLabel, AnimatedHeading } from "@/components/animated-text";

const services = [
  {
    icon: MousePointerClick,
    title: "Pay-Per-Click (PPC)",
    description:
      "From traffic to leads or conversions, maximize the potential of your brand with tailored Pay Per Click services that deliver measurable ROI.",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description:
      "Our Social Media Marketing services help you increase brand visibility, engage your audience, and build lasting customer relationships.",
    gradient: "from-purple-500 to-pink-400",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description:
      "SEO website building for search engine success. We help optimize all Google ranking criteria to drive organic traffic growth.",
    gradient: "from-green-500 to-emerald-400",
  },
  {
    icon: Globe,
    title: "Web Application Development",
    description:
      "We build responsive, scalable web applications using modern technologies like React, Node.js, and cloud infrastructure.",
    gradient: "from-orange-500 to-amber-400",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile apps that engage users and deliver seamless experiences across all devices.",
    gradient: "from-indigo-500 to-violet-400",
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Tailored software solutions that address your specific business challenges, from API integrations to enterprise systems.",
    gradient: "from-rose-500 to-red-400",
  },
];

export function ServicesSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-background" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimatedLabel text="OUR SERVICES" className="mb-4" />
          <AnimatedHeading
            text="What We Offer"
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="max-w-3xl mx-auto text-lg text-muted-foreground"
          >
            We excel in delivering meticulously crafted, personalized solutions infused with 
            innovation designed to elevate your digital presence and drive business growth.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card
                className="group relative h-full p-8 hover-elevate overflow-visible cursor-pointer border-border/50"
                data-testid={`card-service-${index}`}
              >
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </motion.div>

                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                  <span className="text-sm">Learn More</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
