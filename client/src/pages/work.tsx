import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, ExternalLink, Building2, ShoppingBag, GraduationCap, MapPin, Instagram, Globe, BarChart3, Megaphone, ChevronDown, Play, X } from "lucide-react";
import { SiInstagram, SiFacebook, SiLinkedin } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import metawareLogo from "@assets/Screenshot_2026-02-24_at_22.29.12-removebg-preview_1771957785047.png";
import nexmuvImg from "@assets/Screenshot_2026-02-24_at_22.54.24_1771959268658.png";
import hdfcImg from "@assets/image_1771962597216.png";
import zookeeperImg from "@assets/image_1771962871179.png";
import yesBankImg from "@assets/image_1771963360700.png";
import sulmiImg from "@assets/image_1771962910005.png";
import reachIvyImg from "@assets/image_1771962988977.png";
import vegaImg from "@assets/image_1771963020980.png";
import jrnyonImg from "@assets/image_1771963093386.png";
import knotFilteredImg from "@assets/image_1771967609435.png";
import zookeeperGallery1 from "@assets/Screenshot_2026-02-25_at_00.58.50_1771966751219.png";
import zookeeperGallery2 from "@assets/Screenshot_2026-02-25_at_00.59.02_1771966751221.png";

const COLORS = {
  blue: "#0A2540",
  teal: "#2F8F9D",
  white: "#FFFFFF",
  black: "#070707",
};

function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
  ];

  return (
    <header>
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center cursor-pointer">
            <img src={metawareLogo} alt="MetaWare - Digital Marketing Agency" className="h-10" />
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <span 
                className="text-sm font-medium uppercase tracking-wider cursor-pointer hover:opacity-70 transition-opacity" 
                style={{ color: COLORS.black }}
                data-testid={`link-nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </span>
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
            className="md:hidden w-8 h-8 flex flex-col justify-center items-center gap-1.5"
            data-testid="button-menu"
          >
            <span className={`w-6 h-0.5 bg-black transition-transform ${mobileMenuOpen ? "rotate-45 translate-y-1" : ""}`} />
            <span className={`w-6 h-0.5 bg-black transition-transform ${mobileMenuOpen ? "-rotate-45 -translate-y-1" : ""}`} />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-white border-t border-gray-100 px-6 py-4"
        >
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <span
                className="block py-3 text-sm font-medium tracking-wide text-black hover:opacity-70"
                data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </span>
            </Link>
          ))}
        </motion.div>
      )}
    </motion.nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>OUR WORK</p>
          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8" style={{ color: COLORS.black }}>
            PROJECTS THAT
            <br />
            <span style={{ color: COLORS.teal }}>MAKE AN IMPACT</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From Dubai to Mumbai, we deliver measurable results for brands across the UAE, Gulf, and India. Here's a look at the work that defines us.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedProject() {
  return (
    <section className="py-24" style={{ backgroundColor: COLORS.black }}>
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          <div>
            <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>FEATURED PROJECT</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
              NEXMUV MOBILITY PLATFORM
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              A comprehensive digital transformation for NexMuv, including brand identity, mobile app development, and a full-scale digital marketing campaign that increased user acquisition by 340%.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {["Mobile App", "Brand Identity", "Digital Marketing", "UI/UX Design"].map((tag) => (
                <span 
                  key={tag}
                  className="px-4 py-2 rounded-full text-sm font-medium text-white border border-white/20"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a href="https://nexmuv.com/" target="_blank" rel="noopener noreferrer">
              <Button 
                className="rounded-full px-8 text-white"
                style={{ backgroundColor: COLORS.teal }}
                data-testid="button-view-case-study"
              >
                View Case Study
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden">
              <img 
                src={nexmuvImg} 
                alt="NexMuv app - digital marketing case study by MetaWare showing 340% user growth" 
                className="w-full h-full object-cover"
                style={{ objectPosition: "100% center" }}
                loading="lazy"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 p-4 sm:p-6 rounded-2xl bg-white shadow-xl"
            >
              <p className="text-2xl sm:text-4xl font-black" style={{ color: COLORS.teal }}>340%</p>
              <p className="text-gray-600 font-medium text-sm sm:text-base">User Growth</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CaseStudyCard({ 
  project, 
  index 
}: { 
  project: { 
    title: string; 
    category: string; 
    description: string; 
    tags: string[]; 
    result: string; 
    resultLabel: string;
    icon: any;
    bgColor: string;
    image?: string;
    gallery?: { type: "image" | "video"; src: string; label?: string }[];
  }; 
  index: number;
}) {
  const isEven = index % 2 === 0;
  const Icon = project.icon;
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<{ type: string; src: string } | null>(null);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-50px" }}
        className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
      >
        <div className={!isEven ? "lg:order-2" : ""}>
          <div className="flex items-center gap-3 mb-4">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: project.bgColor }}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>
            <p className="font-bold tracking-wider text-sm" style={{ color: COLORS.teal }}>{project.category}</p>
          </div>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-4 whitespace-pre-line" style={{ color: COLORS.black }}>
            {project.title}
          </h3>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span 
                key={tag}
                className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border"
                style={{ borderColor: COLORS.teal, color: COLORS.teal }}
              >
                {tag}
              </span>
            ))}
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div>
              <button
                onClick={() => setGalleryOpen(!galleryOpen)}
                className="flex items-center gap-2 group"
                data-testid={`button-gallery-${project.title.toLowerCase().replace(/ /g, "-")}`}
              >
                <span className="text-sm font-bold uppercase tracking-wider" style={{ color: COLORS.teal }}>
                  {galleryOpen ? "Hide" : "View"} Project Gallery
                </span>
                <motion.div
                  animate={{ rotate: galleryOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5" style={{ color: COLORS.teal }} />
                </motion.div>
              </button>

              <AnimatePresence>
                {galleryOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <div className={`grid gap-3 mt-4 ${project.gallery.length === 1 ? "grid-cols-1 max-w-xs" : project.gallery.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
                      {project.gallery.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.08 }}
                          className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 cursor-pointer group"
                          style={{ backgroundColor: "#F5F5F5" }}
                          onClick={() => setLightboxItem(item)}
                          data-testid={`gallery-item-${project.title.toLowerCase().replace(/ /g, "-")}-${i}`}
                        >
                          {item.type === "image" ? (
                            <img
                              src={item.src}
                              alt={item.label || `${project.title} portfolio work by MetaWare - ${i + 1}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center relative">
                              <video
                                src={item.src}
                                className="w-full h-full object-cover"
                                muted
                                playsInline
                                preload="none"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                                <div
                                  className="w-10 h-10 rounded-full flex items-center justify-center"
                                  style={{ backgroundColor: COLORS.teal }}
                                >
                                  <Play className="w-4 h-4 text-white ml-0.5" />
                                </div>
                              </div>
                            </div>
                          )}
                          {item.label && (
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                              <p className="text-white text-[10px] sm:text-xs font-medium">{item.label}</p>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        <div className={!isEven ? "lg:order-1" : ""}>
          <div 
            className="aspect-[4/3] rounded-2xl overflow-hidden relative group border border-gray-200"
            style={{ backgroundColor: "#F5F5F5" }}
          >
            <div className="absolute inset-0 flex items-center justify-center p-8">
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={`${project.title} - ${project.category} project by MetaWare`} 
                  className="max-h-24 sm:max-h-32 md:max-h-40 max-w-[80%] object-contain"
                  loading="lazy"
                />
              ) : (
                <div className="flex flex-col items-center text-center">
                  <Icon className="w-12 h-12 sm:w-16 sm:h-16 mb-4" style={{ color: COLORS.teal }} />
                  <span className="text-2xl sm:text-3xl font-black uppercase" style={{ color: COLORS.blue, opacity: 0.15 }}>{project.title}</span>
                </div>
              )}
            </div>
            <motion.div 
              className="absolute bottom-4 right-4 p-4 rounded-xl bg-white shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-xl sm:text-2xl font-black" style={{ color: COLORS.teal }}>{project.result}</p>
              <p className="text-gray-500 text-xs sm:text-sm font-medium">{project.resultLabel}</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightboxItem(null)}
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              data-testid="button-lightbox-close"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-2xl w-full rounded-2xl overflow-hidden flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {lightboxItem.type === "image" ? (
                <img
                  src={lightboxItem.src}
                  alt="Gallery"
                  className="w-auto h-auto max-w-full max-h-[85vh] object-contain rounded-2xl"
                />
              ) : (
                <video
                  src={lightboxItem.src}
                  className="w-auto h-auto max-w-full max-h-[85vh] object-contain bg-black rounded-2xl"
                  controls
                  autoPlay
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectsShowcase() {
  const projects = [
    { 
      title: "HDFC Bank", 
      category: "EVENT TECH & ENGAGEMENT",
      description: "Built a scalable event management portal handling 1,000+ registrations, integrated with real-time attendance tracking and an automated lucky draw system to streamline on-ground engagement.",
      tags: ["Event Portal", "Real-time Tracking", "Automation", "Lucky Draw System"],
      result: "1,000+",
      resultLabel: "Registrations Handled",
      icon: Building2,
      bgColor: COLORS.blue,
      image: hdfcImg,
      gallery: [
        { type: "video" as const, src: "/videos/hdfc-project.mp4", label: "HDFC Bank Event Portal" },
      ],
    },
    { 
      title: "Zookeeper", 
      category: "SOCIAL MEDIA GROWTH",
      description: "Led end-to-end Instagram growth strategy, achieving 4000% follower growth in 24 months through content optimization, performance marketing, and audience engagement frameworks.",
      tags: ["Instagram Strategy", "Content Optimization", "Performance Marketing", "Engagement"],
      result: "4,000%",
      resultLabel: "Follower Growth",
      icon: Instagram,
      bgColor: COLORS.black,
      image: zookeeperImg,
      gallery: [
        { type: "image" as const, src: zookeeperGallery1, label: "Instagram Profile — 22.5K Followers" },
        { type: "image" as const, src: zookeeperGallery2, label: "Growth Analytics — 2,366 New Follows" },
      ],
    },
    { 
      title: "YES Bank", 
      category: "DIGITAL AUTOMATION",
      description: "Designed and deployed a digital seating automation tool mapping 700+ seats using employee-coded access, ensuring operational efficiency and seamless event execution.",
      tags: ["Seating Automation", "Employee Access", "Event Tech", "Digital Tools"],
      result: "700+",
      resultLabel: "Seats Automated",
      icon: Building2,
      bgColor: COLORS.teal,
      image: yesBankImg,
      gallery: [
        { type: "video" as const, src: "/videos/yesbank-project.mp4", label: "Seating Automation Tool" },
      ],
    },
    { 
      title: "Sulmi", 
      category: "MARKETING & PR",
      description: "Established and operated the Marketing & PR function during pre-launch phase — leading brand positioning, social media strategy, performance marketing, and go-to-market launch planning.",
      tags: ["Brand Positioning", "Social Media", "Performance Marketing", "Go-to-Market"],
      result: "Full GTM",
      resultLabel: "Launch Strategy",
      icon: Megaphone,
      bgColor: COLORS.black,
      image: sulmiImg,
      gallery: [
        { type: "image" as const, src: sulmiImg, label: "Brand Positioning" },
        { type: "image" as const, src: sulmiImg, label: "Social Media Strategy" },
        { type: "image" as const, src: sulmiImg, label: "Go-to-Market Plan" },
      ],
    },
    { 
      title: "ReachIvy", 
      category: "PERFORMANCE MARKETING",
      description: "Developed a performance-driven student acquisition strategy combining paid media, content funnels, and lead nurturing systems to generate high-intent study-abroad inquiries across multiple geographies.",
      tags: ["Paid Media", "Content Funnels", "Lead Nurturing", "Multi-Geo"],
      result: "Multi-Geo",
      resultLabel: "Student Acquisition",
      icon: GraduationCap,
      bgColor: COLORS.teal,
      image: reachIvyImg,
      gallery: [
        { type: "image" as const, src: reachIvyImg, label: "Paid Media Campaigns" },
        { type: "image" as const, src: reachIvyImg, label: "Content Funnels" },
        { type: "image" as const, src: reachIvyImg, label: "Lead Nurturing System" },
      ],
    },
    { 
      title: "Vega Visionary", 
      category: "DIGITAL GROWTH",
      description: "Built and executed an end-to-end digital growth framework including funnel design, paid advertising, and conversion optimization to scale enrollments and strengthen brand authority in the education segment.",
      tags: ["Funnel Design", "Paid Advertising", "CRO", "Brand Authority"],
      result: "E2E Growth",
      resultLabel: "Framework Delivered",
      icon: BarChart3,
      bgColor: COLORS.blue,
      image: vegaImg,
      gallery: [
        { type: "image" as const, src: vegaImg, label: "Funnel Design" },
        { type: "image" as const, src: vegaImg, label: "Paid Advertising" },
        { type: "image" as const, src: vegaImg, label: "Conversion Optimization" },
      ],
    },
    { 
      title: "JrnyOn", 
      category: "BRAND & DIGITAL STRATEGY",
      description: "Crafted brand positioning and digital storytelling strategy for a premium travel marketplace, integrating influencer collaborations, community building, and curated launch campaigns to drive discovery and bookings.",
      tags: ["Brand Strategy", "Influencer Marketing", "Community", "Launch Campaigns"],
      result: "Premium",
      resultLabel: "Brand Launch",
      icon: MapPin,
      bgColor: COLORS.teal,
      image: jrnyonImg,
      gallery: [
        { type: "image" as const, src: jrnyonImg, label: "Brand Identity" },
        { type: "image" as const, src: jrnyonImg, label: "Influencer Campaigns" },
        { type: "image" as const, src: jrnyonImg, label: "Launch Strategy" },
      ],
    },
    {
      title: "Knot Filtered\n(Rashi Entertainment)",
      category: "PREMIUM CONTENT",
      description: "Developed high-impact, premium vertical video content and rapid-turnaround reels strategy for a $5M event, maximizing digital visibility during and post-event.",
      tags: ["Video Production", "Reels Strategy", "Event Coverage", "Digital Visibility"],
      result: "$5M",
      resultLabel: "Event Scale",
      icon: Globe,
      bgColor: COLORS.blue,
      image: knotFilteredImg,
      gallery: [
        { type: "image" as const, src: hdfcImg, label: "Event Content" },
        { type: "image" as const, src: hdfcImg, label: "Reels Production" },
        { type: "image" as const, src: hdfcImg, label: "Digital Coverage" },
      ],
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>CASE STUDIES</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight" style={{ color: COLORS.black }}>
            WORK THAT DELIVERS
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
            Each project represents a unique challenge solved with strategy, creativity, and measurable outcomes.
          </p>
        </div>

        <div className="space-y-20 md:space-y-28">
          {projects.map((project, index) => (
            <CaseStudyCard 
              key={project.title} 
              project={project} 
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ResultsSection() {
  const results = [
    { value: "4,000%", label: "Max Follower Growth" },
    { value: "1,000+", label: "Registrations Managed" },
    { value: "10+", label: "Industries Served" },
    { value: "$5M+", label: "Event Scale Handled" },
  ];

  return (
    <section className="py-24" style={{ backgroundColor: COLORS.teal }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-white">
            RESULTS THAT SPEAK
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {results.map((result, index) => (
            <motion.div
              key={result.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-2">{result.value}</p>
              <p className="text-white/70 font-medium uppercase tracking-wider text-xs sm:text-sm">{result.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight mb-8" style={{ color: COLORS.black }}>
            LET'S CREATE
            <br />
            SOMETHING GREAT
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-12">
            Have a project in mind? Let's discuss how we can bring it to life.
          </p>
          <Link href="/contact">
            <Button 
              className="h-14 px-8 rounded-full text-white font-bold text-lg"
              style={{ backgroundColor: COLORS.black }}
              data-testid="button-work-cta"
            >
              Start Your Project
              <ArrowUpRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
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

export default function Work() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Our Work | Digital Marketing Case Studies Dubai & India | MetaWare</title>
        <meta name="description" content="Explore MetaWare's portfolio of digital marketing, web development, and branding projects for clients across Dubai, UAE, and India. Real case studies with measurable results from our Dubai and Mumbai teams." />
        <link rel="canonical" href="https://metawareai.io/work" />
        <link rel="alternate" hreflang="en-ae" href="https://metawareai.io/work" />
        <link rel="alternate" hreflang="en-in" href="https://metawareai.io/work" />
        <link rel="alternate" hreflang="en-qa" href="https://metawareai.io/work" />
        <link rel="alternate" hreflang="en-sa" href="https://metawareai.io/work" />
        <link rel="alternate" hreflang="en" href="https://metawareai.io/work" />
        <meta name="geo.region" content="AE-DU" />
        <meta name="geo.placename" content="Dubai" />
        <meta property="og:title" content="Our Work | Digital Marketing Case Studies Dubai & India" />
        <meta property="og:description" content="Real results for real brands. Digital marketing, branding, and web development projects across the UAE and India." />
        <meta property="og:url" content="https://metawareai.io/work" />
        <script type="application/ld+json">{`{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://metawareai.io/"},
            {"@type": "ListItem", "position": 2, "name": "Our Work", "item": "https://metawareai.io/work"}
          ]
        }`}</script>
      </Helmet>
      <Navigation />
      <main>
        <HeroSection />
        <FeaturedProject />
        <ProjectsShowcase />
        <ResultsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
