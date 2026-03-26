import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Quote, Loader2, CheckCircle2, Play, Users, TrendingUp, Target, Globe, Palette, Camera, Megaphone, BarChart3, Smartphone, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import {
  SiInstagram,
  SiFacebook,
  SiLinkedin,
} from "react-icons/si";

import productionImg from "@assets/stock_images/professional_video_p_a47c18a5.jpg";
import digitalImg from "@assets/stock_images/digital_marketing_an_c462829b.jpg";
import brandingImg from "@assets/stock_images/creative_branding_de_437a3189.jpg";
import strategyImg from "@assets/stock_images/business_strategy_pl_cc8d4604.jpg";
import webDevImg from "@assets/stock_images/modern_web_developme_534dc564.jpg";
import mobileImg from "@assets/stock_images/mobile_app_developme_820418ee.jpg";
import marketingImg from "@assets/stock_images/social_media_marketi_4f867de9.jpg";
import growthImg from "@assets/stock_images/business_growth_succ_74de5cb7.jpg";
import metawareLogo from "@assets/Screenshot_2026-02-24_at_22.29.12-removebg-preview_1771957785047.png";


import capgeminiLogo from "@assets/Screenshot_2026-01-12_at_17.51.16_1768225882218.png";
import ibmLogo from "@assets/Partner_logo_16-9_IBM.png_1768225836417.png";
import infosysLogo from "@assets/infosys_1768225654675.jpg";
import jrnyonLogo from "@assets/jrnyon_logo_1768226324053.jpeg";
import nexmuvLogo from "@assets/Screenshot_2026-01-12_at_17.55.27_1768226142434.png";
import frrForexLogo from "@assets/c5f0e2_a61858dbd6cd4703ae7046015c291ba6~mv2_(1)_1768225226584.png";
import hdfcLogo from "@assets/HDFC-Bank-logo_1768225232582.png";
import yesBankLogo from "@assets/YES_Bank_Logo_1768225255365.webp";
import teamMember1 from "@assets/-e319cf78-317f-4bb5-9402-5ab982f5993d_1768228491261.png";
import teamMember2 from "@assets/aiease_1768228284578_1768228491277.jpg";
import teamMember3 from "@assets/aiease_1768229449042_1768229504396.jpg";
import teamMember4 from "@assets/Gemini_Generated_Image_tbrusxtbrusxtbru_1768230184117.png";

const COLORS = {
  blue: "#0A2540",
  teal: "#2F8F9D",
  black: "#070707",
  white: "#FFFFFF",
};

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Work", href: "/work" },
    { name: "Services", href: "/services" },
  ];

  return (
    <header>
    <nav
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center" data-testid="link-logo">
          <img src={metawareLogo} alt="MetaWare - Digital Marketing Agency" className="h-10" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium tracking-wide transition-colors text-gray-700 hover:text-black"
              data-testid={`link-nav-${item.name.toLowerCase()}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/contact">
            <Button
              className="rounded-full px-4 sm:px-6 text-white text-sm"
              style={{ backgroundColor: COLORS.teal }}
              data-testid="button-nav-contact"
            >
              Let's Talk
              <ArrowUpRight className="w-4 h-4 ml-1 sm:ml-2" />
            </Button>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 flex flex-col justify-center items-center gap-1.5 text-gray-700"
            data-testid="button-menu"
          >
            <span className={`w-6 h-0.5 bg-current transition-transform ${mobileMenuOpen ? "rotate-45 translate-y-1" : ""}`} />
            <span className={`w-6 h-0.5 bg-current transition-transform ${mobileMenuOpen ? "-rotate-45 -translate-y-1" : ""}`} />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-white border-t border-gray-100 px-6 py-4"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block py-3 text-sm font-medium tracking-wide text-black hover:opacity-70"
              data-testid={`link-mobile-nav-${item.name.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative h-screen overflow-hidden" style={{ backgroundColor: COLORS.black }}>
      <div className="absolute inset-0 z-0">
        <video
          src="/videos/hero-bg.mp4?v=3"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 30% 50%, ${COLORS.blue}40 0%, transparent 50%), radial-gradient(circle at 70% 50%, ${COLORS.teal}40 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center z-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center"
        >
          <h1 className="text-white text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none">
            DIGITAL
            <br />
            <span style={{ color: COLORS.teal }}>EXCELLENCE</span>
          </h1>
          <p className="text-white/60 text-sm sm:text-base md:text-lg mt-4 md:mt-6 tracking-wide font-medium">
            Serving Brands Across Dubai, UAE & The Gulf
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}

function TaglineSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.6, 1.2, 1.3, 1.2, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0.3, 1, 1, 1, 0.3]);

  return (
    <section ref={ref} className="relative h-[150vh] flex items-center justify-center" style={{ backgroundColor: COLORS.black }}>
      <div className="sticky top-0 h-screen flex items-center justify-center w-full overflow-hidden">
        <video
          src="/videos/tagline-bg.mp4?v=2"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <motion.div style={{ scale, opacity }} className="relative z-10 text-center px-4 max-w-5xl">
          <h2 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight uppercase text-white">
            YOUR ONE-STOP HUB FOR
            <br />
            <span style={{ color: COLORS.teal }}>MARKETING, TECHNOLOGY,</span>
            <br />
            AND DIGITAL GROWTH
          </h2>
        </motion.div>
      </div>
    </section>
  );
}

function AboutStackSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} className="relative min-h-screen bg-white flex items-center overflow-hidden py-24">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <motion.div style={{ y }}>
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>WHO WE ARE</p>
          <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6" style={{ color: COLORS.black }}>
            CRAFTING
            <br />
            <span style={{ color: COLORS.teal }}>DIGITAL</span>
            <br />
            EXPERIENCES
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            We're a full-service digital marketing agency serving businesses from Dubai to Mumbai. 
            From brand identity to performance campaigns, we transform ideas into impactful digital experiences across the UAE, Gulf, and India.
          </p>
          <div className="flex gap-4">
            <Button 
              className="text-white rounded-full px-8" 
              style={{ backgroundColor: COLORS.teal }}
              data-testid="button-learn-more"
            >
              Learn More
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { target: 200, suffix: "+", label: "Projects Delivered" },
            { target: 60, suffix: "+", label: "Happy Clients" },
            { target: 6, suffix: "+", label: "Years Experience" },
            { target: 20, suffix: "+", label: "Team Members" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-100 rounded-2xl p-6 text-center"
            >
              <div className="text-4xl md:text-5xl font-black mb-2" style={{ color: COLORS.teal }}>
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StickyServiceCard({
  title,
  description,
  index,
  icon: Icon,
  features,
  image,
}: {
  title: string;
  description: string;
  index: number;
  icon: any;
  features: string[];
  image: string;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.5, 1]);

  const colorPattern = [COLORS.black, COLORS.white, COLORS.teal];
  const bgColor = colorPattern[index % 3];
  const textColor = bgColor === COLORS.white ? COLORS.black : COLORS.white;
  const numberColor = bgColor === COLORS.white ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.2)";

  return (
    <motion.div
      ref={ref}
      style={{ 
        scale, 
        opacity,
        top: `${80 + index * 15}px`,
      }}
      className="sticky relative h-[60vh] md:h-[80vh] rounded-3xl overflow-hidden shadow-2xl"
    >
      <div 
        className="absolute inset-0"
        style={{ 
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div 
        className="absolute inset-0"
        style={{ backgroundColor: bgColor, opacity: 0.85 }}
      />
      
      <div className="relative h-full flex flex-col justify-between p-6 sm:p-8 md:p-12 z-10">
        <div className="flex items-start justify-between mb-6 md:mb-0">
          <div 
            className="w-12 h-12 md:w-20 md:h-20 rounded-2xl backdrop-blur-sm flex items-center justify-center"
            style={{ backgroundColor: bgColor === COLORS.white ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.2)" }}
          >
            <Icon className="w-6 h-6 md:w-10 md:h-10" style={{ color: textColor }} />
          </div>
          <div className="text-4xl md:text-8xl font-black" style={{ color: numberColor }}>
            0{index + 1}
          </div>
        </div>

        <div>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 leading-tight"
            style={{ color: textColor }}
          >
            {title}
          </motion.h3>
          
          <div 
            className="rounded-2xl p-4 sm:p-6 md:p-8 max-w-2xl backdrop-blur-sm"
            style={{ backgroundColor: bgColor === COLORS.white ? COLORS.black : COLORS.white }}
          >
            <p 
              className="text-base md:text-xl font-bold tracking-wide leading-relaxed mb-4 md:mb-6" 
              style={{ color: bgColor === COLORS.white ? COLORS.white : COLORS.black }}
            >
              {description}
            </p>
            <div className="flex flex-wrap gap-2">
              {features.map((feature) => (
                <span 
                  key={feature} 
                  className="px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-semibold"
                  style={{ backgroundColor: COLORS.teal, color: COLORS.white }}
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ServicesSection() {
  const services = [
    {
      title: "CREATIVE PRODUCTION",
      description: "WHERE COMMERCE MEETS CRAFT. STORIES THAT SELL.",
      icon: Camera,
      features: ["Video Production", "Photography", "Motion Graphics", "3D Animation"],
      image: productionImg,
    },
    {
      title: "DIGITAL PERFORMANCE",
      description: "DATA-DRIVEN. RESULTS-OBSESSED. ALWAYS ON.",
      icon: BarChart3,
      features: ["SEO", "PPC Ads", "Social Media", "Analytics"],
      image: digitalImg,
    },
    {
      title: "BRAND IDENTITY",
      description: "BUILDING BRANDS THAT PEOPLE REMEMBER.",
      icon: Palette,
      features: ["Logo Design", "Brand Strategy", "Visual Identity", "Guidelines"],
      image: brandingImg,
    },
    {
      title: "STRATEGIC CONSULTING",
      description: "OUTTHINK. OUTPLAN. OUTPERFORM.",
      icon: Target,
      features: ["Market Research", "Competitor Analysis", "Go-to-Market", "Growth"],
      image: strategyImg,
    },
    {
      title: "WEB EXPERIENCES",
      description: "DIGITAL SPACES DESIGNED TO CONVERT.",
      icon: Globe,
      features: ["Custom Websites", "E-commerce", "Web Apps", "CMS"],
      image: webDevImg,
    },
    {
      title: "MOBILE SOLUTIONS",
      description: "INTUITIVE APPS. SEAMLESS EXPERIENCES.",
      icon: Smartphone,
      features: ["iOS Apps", "Android Apps", "Cross-platform", "UI/UX"],
      image: mobileImg,
    },
    {
      title: "CONTENT & MARKETING",
      description: "YOUR STORY. AMPLIFIED EVERYWHERE.",
      icon: Megaphone,
      features: ["Content Marketing", "Email Campaigns", "Influencer", "PR"],
      image: marketingImg,
    },
    {
      title: "GROWTH ENGINE",
      description: "SCALE SMARTER. GROW FASTER. WIN BIGGER.",
      icon: TrendingUp,
      features: ["Growth Hacking", "A/B Testing", "CRO", "Retention"],
      image: growthImg,
    },
  ];

  return (
    <section className="relative bg-gray-100 pt-24 pb-[60vh]">
      <div className="text-center mb-16 px-4">
        <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>WHAT WE DO</p>
        <h2 className="text-5xl md:text-7xl font-black tracking-tight" style={{ color: COLORS.black }}>
          OUR SERVICES
        </h2>
      </div>

      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {services.map((service, index) => (
          <StickyServiceCard
            key={service.title}
            {...service}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

function CaseStudyCard({ project, className = "" }: { project: { name: string; category: string; video: string; cropBottom?: boolean }; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }
  }, []);

  return (
    <div
      className={`relative rounded-2xl overflow-hidden group cursor-pointer ${className}`}
      style={{ position: "relative" }}
    >
      <video
        ref={videoRef}
        src={project.video}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: project.cropBottom ? "120%" : "100%", objectFit: "cover", objectPosition: project.cropBottom ? "center top" : "center" }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
        <p className="text-xs font-medium opacity-70 mb-1 tracking-wider">{project.category}</p>
        <h3 className="text-xl md:text-2xl font-bold">{project.name}</h3>
      </div>

      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10" />
    </div>
  );
}

function CaseStudiesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const col1Y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const column1 = [
    { name: "Sabor", category: "BRANDING & DESIGN", video: "/videos/sabor.mp4" },
    { name: "Kinowall", category: "PERFORMANCE MARKETING", video: "/videos/kinowall.mp4" },
  ];

  const column2 = [
    { name: "Zookeeper", category: "STRATEGY & CREATIVE", video: "/videos/interior_decorator.mp4" },
    { name: "Sulmi", category: "WEB DEVELOPMENT", video: "/videos/arabic_design.mp4" },
  ];

  const column3 = [
    { name: "Eleevate Overseas", category: "AI VIDEO", video: "/videos/every_challenge.mp4", cropBottom: true },
    { name: "Knot Filtered", category: "VIDEO PRODUCTION", video: "/videos/knot-filtered.mp4" },
  ];

  return (
    <section ref={containerRef} className="py-24 overflow-hidden" style={{ backgroundColor: COLORS.black }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-start gap-2 mb-8">
          <div className="w-2 h-12 rounded-full" style={{ backgroundColor: COLORS.teal }} />
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white">Our Work</h2>
            <p className="text-white/70 mt-2 max-w-md">
              It's all about taking a concept from idea to execution. 
              Take a quick peek at how we've done this for our clients.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div style={{ y: col1Y }} className="space-y-4 hidden md:block">
            {column1.map((project) => (
              <CaseStudyCard 
                key={project.name} 
                project={project} 
                className="aspect-square"
              />
            ))}
          </motion.div>

          <motion.div style={{ y: col2Y }} className="space-y-4 hidden md:block">
            {column2.map((project, index) => (
              <CaseStudyCard 
                key={project.name} 
                project={project} 
                className={index === 0 ? "aspect-[4/3]" : "aspect-[3/4]"}
              />
            ))}
          </motion.div>

          <motion.div style={{ y: col3Y }} className="space-y-4 hidden md:block">
            {column3.map((project, index) => (
              <CaseStudyCard 
                key={project.name} 
                project={project} 
                className={index === 0 ? "aspect-[3/4]" : "aspect-square"}
              />
            ))}
          </motion.div>

          <div className="space-y-4 md:hidden col-span-1">
            {[...column1, ...column2, ...column3].map((project) => (
              <CaseStudyCard 
                key={project.name} 
                project={project} 
                className="aspect-video"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    { number: "01", title: "DISCOVER", description: "We dive deep into your brand, audience, and goals to uncover unique opportunities." },
    { number: "02", title: "STRATEGIZE", description: "We craft a comprehensive roadmap tailored to your specific objectives." },
    { number: "03", title: "CREATE", description: "Our creative team brings the strategy to life with stunning visuals and content." },
    { number: "04", title: "LAUNCH", description: "We execute campaigns across all channels for maximum impact." },
    { number: "05", title: "OPTIMIZE", description: "Continuous analysis and refinement to ensure peak performance." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>HOW WE WORK</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight" style={{ color: COLORS.black }}>
            OUR PROCESS
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block" />
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 md:hidden" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-start gap-4 md:items-center md:gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div 
                className="w-16 h-16 rounded-full flex-shrink-0 flex items-center justify-center text-white font-black text-xl z-10 order-first md:order-none"
                style={{ backgroundColor: index % 2 === 0 ? COLORS.blue : COLORS.teal }}
              >
                {step.number}
              </div>

              <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:order-first" : "md:text-left md:order-last"}`}>
                <div 
                  className="inline-block text-white px-6 py-3 rounded-full text-sm font-bold mb-4"
                  style={{ backgroundColor: index % 2 === 0 ? COLORS.blue : COLORS.teal }}
                >
                  STEP {step.number}
                </div>
                <h3 className="text-2xl md:text-4xl font-black mb-4" style={{ color: COLORS.black }}>{step.title}</h3>
                <p className="text-gray-600 text-base md:text-lg">{step.description}</p>
              </div>
              
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      quote: "It was a pleasure to work with MetaWare and Abel Gonsalves and his team. He and the team are incredibly creative, designing and posting unique and engaging posts on all my social media platforms. All this was accomplished with great professionalism and amazingly reasonable pricing. I highly recommend MetaWare for all your social media and website needs.",
      author: "Linda Gartz",
      company: "Award-winning Author",
      role: "Author of Redlined",
    },
    {
      quote: "I have worked with Abel for almost a year now and am extremely pleased with the results that they have shown. They are extremely hands on and our growth is a testament to that.",
      author: "Dev Mehta",
      company: "FRR Forex",
      role: "Director",
    },
    {
      quote: "The ROI we've seen since partnering with MetaWare has been incredible. Highly recommend their full-service approach.",
      author: "Emily Watson",
      company: "Nexus AI",
      role: "Founder",
    },
    {
      quote: "Their attention to detail and commitment to excellence sets them apart. A true partner in every sense.",
      author: "David Park",
      company: "CloudPeak",
      role: "CMO",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-24" style={{ backgroundColor: COLORS.teal }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <p className="font-bold tracking-wider mb-4 text-white/80">TESTIMONIALS</p>
            <h2 className="text-4xl md:text-5xl font-black text-white">
              What they say
              <br />
              about us
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <button
              onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              data-testid="button-testimonial-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
              className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              data-testid="button-testimonial-next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: `-${currentIndex * (100 / testimonials.length)}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ width: `${testimonials.length * 50}%` }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm"
                style={{ 
                  width: `calc(${100 / testimonials.length}% - 18px)`,
                  flexShrink: 0,
                }}
                animate={{
                  scale: index === currentIndex ? 1 : 0.95,
                  opacity: index === currentIndex ? 1 : 0.7,
                }}
                transition={{ duration: 0.3 }}
              >
                <Quote className="w-8 h-8 mb-6" style={{ color: COLORS.blue }} />
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                  {testimonial.quote}
                </p>
                <div>
                  <p className="font-bold" style={{ color: COLORS.black }}>{testimonial.author}</p>
                  <p className="text-gray-500">{testimonial.role}, {testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className="w-2.5 h-2.5 rounded-full transition-all duration-300"
              style={{
                backgroundColor: index === currentIndex ? COLORS.white : "rgba(255,255,255,0.3)",
                transform: index === currentIndex ? "scale(1.3)" : "scale(1)",
              }}
              data-testid={`button-testimonial-dot-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const team = [
    { name: "Abel Gonsalves", role: "Partner, Digital Strategy", image: teamMember1, linkedin: "https://www.linkedin.com/in/abel-gonsalves-a8310114b/" },
    { name: "Mairaa Jhanjee", role: "Lead Digital Consultant", image: teamMember2, linkedin: "https://www.linkedin.com/in/mairaajhanjee/" },
    { name: "Srijan Shukla", role: "Partner, Technology", image: teamMember3, linkedin: "https://www.linkedin.com/in/srijanshukla9/" },
    { name: "Burzin Sutaria", role: "Partner, Management Consulting", image: teamMember4, linkedin: "https://www.linkedin.com/in/burzin-sutaria-a8a46ba7/" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>THE TEAM</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight" style={{ color: COLORS.black }}>
            MEET US
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div 
                className="aspect-square rounded-2xl mb-4 overflow-hidden group-hover:scale-105 transition-transform relative"
              >
                <img 
                  src={member.image} 
                  alt={`${member.name} - ${member.role} at MetaWare`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <a 
                  href={member.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg"
                  style={{ backgroundColor: COLORS.blue }}
                  data-testid={`link-linkedin-${member.name.split(' ')[0].toLowerCase()}`}
                >
                  <SiLinkedin className="w-5 h-5" />
                </a>
              </div>
              <h3 className="text-xl font-bold" style={{ color: COLORS.black }}>{member.name}</h3>
              <p className="text-gray-500">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientsSection() {
  const clients = [
    { name: "Capgemini", description: "Solution Provider", logo: capgeminiLogo },
    { name: "IBM", description: "Global Partner", logo: ibmLogo },
    { name: "Infosys", description: "Strategic Alliance", logo: infosysLogo },
    { name: "Jrnyon", description: "Technology Partner", logo: jrnyonLogo },
    { name: "NexMuv", description: "Technology Partner", logo: nexmuvLogo },
    { name: "FRR Forex", description: "Financial Partner", logo: frrForexLogo },
    { name: "HDFC Bank", description: "Banking Partner", logo: hdfcLogo },
    { name: "YES Bank", description: "Financial Partner", logo: yesBankLogo },
  ];

  return (
    <section className="py-16 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-gray-500 font-medium tracking-wider mb-12">TRUSTED BY LEADING BRANDS</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {clients.map((client) => (
            <div
              key={client.name}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="h-20 w-full flex items-center justify-center mb-4">
                <img 
                  src={client.logo} 
                  alt={`${client.name} logo - MetaWare client`} 
                  className="max-h-16 max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/newsletter", { email });
      setIsSubmitted(true);
      toast({
        title: "Let's connect!",
        description: "We'll reach out to discuss your project.",
      });
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail("");
      }, 3000);
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24" style={{ backgroundColor: COLORS.teal }}>
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 sm:p-12 md:p-20 text-center"
        >
          <p className="text-gray-600 font-medium tracking-wide mb-4">
            HAVE A PROJECT IN MIND?
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 md:mb-12" style={{ color: COLORS.black }}>
            LET'S
            <br />
            COLLABORATE
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-14 px-6 rounded-full border-2 text-lg"
              style={{ borderColor: COLORS.black }}
              data-testid="input-cta-email"
            />
            <Button
              type="submit"
              disabled={isSubmitting || isSubmitted}
              className="h-14 px-8 rounded-full text-white font-bold text-lg flex items-center gap-2"
              style={{ backgroundColor: COLORS.black }}
              data-testid="button-get-in-touch"
            >
              {isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isSubmitted ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Sent!
                </>
              ) : (
                <>
                  GET IN TOUCH
                  <ArrowUpRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const footerLinks = [
    { label: "Our Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
    { label: "About Us", href: "/about" },
  ];

  return (
    <footer className="py-8 bg-white border-t border-gray-200" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Link href="/" aria-label="MetaWare home">
            <img src={metawareLogo} alt="MetaWare logo" className="h-8" loading="lazy" />
          </Link>
          <span className="font-bold" style={{ color: COLORS.black }}>{new Date().getFullYear()}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-black transition-colors uppercase tracking-wide"
              data-testid={`link-footer-${link.label.toLowerCase().replace(/ /g, "-")}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="https://www.instagram.com/metaware.agency" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-colors" style={{ color: COLORS.blue }} aria-label="MetaWare on Instagram" data-testid="link-instagram">
            <SiInstagram className="w-5 h-5" />
          </a>
          <a href="https://www.facebook.com/metaware.agency" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-colors" style={{ color: COLORS.blue }} aria-label="MetaWare on Facebook" data-testid="link-facebook">
            <SiFacebook className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/company/metaware-agency" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-colors" style={{ color: COLORS.blue }} aria-label="MetaWare on LinkedIn" data-testid="link-linkedin">
            <SiLinkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function HomeV2() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>MetaWare | Digital Marketing Agency Dubai & India | IT Solutions UAE</title>
        <meta name="description" content="MetaWare is a leading digital marketing agency in Dubai and India. SEO, PPC, social media marketing, web development, and branding for businesses across the UAE, Qatar, and the Gulf." />
        <link rel="canonical" href="https://metawareai.io/" />
        <link rel="alternate" hreflang="en-ae" href="https://metawareai.io/" />
        <link rel="alternate" hreflang="en-in" href="https://metawareai.io/" />
        <link rel="alternate" hreflang="en-qa" href="https://metawareai.io/" />
        <link rel="alternate" hreflang="en-sa" href="https://metawareai.io/" />
        <link rel="alternate" hreflang="en" href="https://metawareai.io/" />
        <meta name="geo.region" content="AE-DU" />
        <meta name="geo.placename" content="Dubai" />
        <meta property="og:title" content="MetaWare | Digital Marketing Agency Dubai & India" />
        <meta property="og:description" content="Premium digital marketing agency in Dubai and India. SEO, PPC, social media, web development, and branding for the UAE and Gulf." />
        <meta property="og:url" content="https://metawareai.io/" />
        <script type="application/ld+json">{`{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://metawareai.io/"}
          ]
        }`}</script>
      </Helmet>
      <Navigation />
      <main>
        <HeroSection />
        <TaglineSection />
        <AboutStackSection />
        <ServicesSection />
        <CaseStudiesSection />
        <ProcessSection />
                <TestimonialsSection />
        <TeamSection />
        <ClientsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
