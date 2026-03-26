import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { 
  Megaphone, 
  Search, 
  Share2, 
  Mail, 
  Code, 
  Smartphone 
} from "lucide-react";
import { AnimatedLabel, AnimatedHeading } from "@/components/animated-text";

const services = [
  {
    icon: Megaphone,
    title: "PPC Advertising",
    description: "Maximize your ROI with data-driven pay-per-click campaigns across Google, Meta, and LinkedIn.",
    gradient: "from-violet-600 to-purple-600",
    stats: "300% avg. ROAS",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Dominate search rankings with our comprehensive SEO strategies that drive organic growth.",
    gradient: "from-purple-600 to-fuchsia-600",
    stats: "Top 3 rankings",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Build meaningful connections and grow your brand presence across all major platforms.",
    gradient: "from-fuchsia-600 to-pink-600",
    stats: "10M+ reach",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "Convert leads into loyal customers with personalized, automated email campaigns.",
    gradient: "from-pink-600 to-rose-600",
    stats: "45% open rate",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Custom, high-performance websites that captivate users and drive conversions.",
    gradient: "from-rose-600 to-orange-600",
    stats: "99.9% uptime",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    gradient: "from-orange-600 to-amber-600",
    stats: "4.8★ avg rating",
  },
];

function StackedCard({ 
  service, 
  index, 
  totalCards 
}: { 
  service: typeof services[0]; 
  index: number; 
  totalCards: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [0.9, 1]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.6, 0.9, 1]
  );

  const topOffset = 100 + index * 40;

  return (
    <motion.div
      ref={cardRef}
      style={{ 
        scale,
        opacity,
        top: `${topOffset}px`,
      }}
      className="sticky h-[400px] md:h-[350px] origin-top"
    >
      <div 
        className={`h-full rounded-2xl bg-gradient-to-br ${service.gradient} p-8 md:p-12 shadow-2xl`}
        style={{
          boxShadow: `0 ${20 + index * 5}px ${40 + index * 10}px rgba(0,0,0,0.3)`,
        }}
      >
        <div className="flex flex-col md:flex-row gap-8 h-full items-center">
          <div className="flex-shrink-0">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <service.icon className="w-10 h-10 md:w-12 md:h-12 text-white" />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-4">
              {service.stats}
            </div>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
              {service.title}
            </h3>
            <p className="text-white/90 text-lg md:text-xl leading-relaxed max-w-xl">
              {service.description}
            </p>
          </div>

          <div className="hidden lg:flex flex-shrink-0 w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm items-center justify-center">
            <span className="text-4xl font-bold text-white/60">
              0{index + 1}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function StackedCardsSection() {
  return (
    <section id="services" className="relative bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <AnimatedLabel text="OUR SERVICES" className="mb-4" />
          <AnimatedHeading
            text="What We Do Best"
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive digital solutions that drive measurable results for your business.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-[200px]">
        <div className="relative">
          {services.map((service, index) => (
            <StackedCard
              key={service.title}
              service={service}
              index={index}
              totalCards={services.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
