import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Target, Lightbulb, Users, Rocket, Heart } from "lucide-react";
import { SiInstagram, SiFacebook, SiLinkedin } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import teamMember1 from "@assets/-e319cf78-317f-4bb5-9402-5ab982f5993d_1768228491261.png";
import teamMember2 from "@assets/aiease_1768228284578_1768228491277.jpg";
import teamMember3 from "@assets/aiease_1768229449042_1768229504396.jpg";
import teamMember4 from "@assets/Gemini_Generated_Image_tbrusxtbrusxtbru_1768230184117.png";
import metawareLogo from "@assets/Screenshot_2026-02-24_at_22.29.12-removebg-preview_1771957785047.png";
import aboutHeroImg from "@assets/image-gen_-_2026-02-24T224758.941_1771958885825.png";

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
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>ABOUT US</p>
          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8" style={{ color: COLORS.black }}>
            WE BUILD
            <br />
            <span style={{ color: COLORS.teal }}>DIGITAL FUTURES</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            MetaWare is a premium digital marketing agency in Dubai and India, dedicated to transforming businesses across the UAE and Gulf through innovative technology and strategic marketing solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function StorySection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} className="py-24" style={{ backgroundColor: COLORS.blue }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>OUR STORY</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-8">
              FROM VISION TO REALITY
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Founded with a passion for excellence, MetaWare emerged from a simple belief: every business deserves access to world-class digital solutions. From our offices in Mumbai and Dubai, we combine cutting-edge technology with creative marketing strategies to deliver results that matter.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Today, we're proud to partner with leading brands across the UAE, Qatar, Saudi Arabia, and India — helping them navigate the digital landscape and achieve sustainable growth through innovation and Gulf-market expertise.
            </p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-block p-6 rounded-2xl bg-white shadow-xl"
            >
              <p className="text-4xl font-black" style={{ color: COLORS.teal }}>7+</p>
              <p className="text-gray-600 font-medium">Years of Excellence</p>
            </motion.div>
          </motion.div>

          <motion.div style={{ y }} className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img 
                src={aboutHeroImg} 
                alt="MetaWare team transforming digital vision to reality" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  const values = [
    { icon: Target, title: "Excellence", description: "We pursue perfection in every project, delivering solutions that exceed expectations." },
    { icon: Lightbulb, title: "Innovation", description: "We embrace new technologies and creative approaches to solve complex challenges." },
    { icon: Users, title: "Collaboration", description: "We work as partners with our clients, building lasting relationships based on trust." },
    { icon: Heart, title: "Integrity", description: "We operate with transparency and honesty in everything we do." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>OUR VALUES</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight" style={{ color: COLORS.black }}>
            WHAT DRIVES US
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-8 rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors"
            >
              <div 
                className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6"
                style={{ backgroundColor: index % 2 === 0 ? COLORS.blue : COLORS.teal }}
              >
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: COLORS.black }}>{value.title}</h3>
              <p className="text-gray-500">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const team = [
    { name: "Abel Gonsalves", role: "Partner, Digital Strategy", image: teamMember1 },
    { name: "Mairaa Jhanjee", role: "Lead Digital Consultant", image: teamMember2 },
    { name: "Srijan Shukla", role: "Partner, Technology", image: teamMember3 },
    { name: "Burzin Sutaria", role: "Partner, Management Consulting", image: teamMember4 },
  ];

  return (
    <section className="py-24" style={{ backgroundColor: COLORS.black }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>LEADERSHIP</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
            MEET THE TEAM
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="aspect-square rounded-2xl mb-4 overflow-hidden group-hover:scale-105 transition-transform">
                <img 
                  src={member.image} 
                  alt={`${member.name} - ${member.role} at MetaWare`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl font-bold text-white">{member.name}</h3>
              <p className="text-gray-400">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: "200+", label: "Projects Delivered" },
    { value: "60+", label: "Happy Clients" },
    { value: "6+", label: "Years Experience" },
    { value: "20+", label: "Team Members" },
  ];

  return (
    <section className="py-24" style={{ backgroundColor: COLORS.teal }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-5xl md:text-6xl font-black text-white mb-2">{stat.value}</p>
              <p className="text-white/70 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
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
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-8" style={{ color: COLORS.black }}>
            READY TO START?
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Let's discuss how we can help transform your business.
          </p>
          <Link href="/contact">
            <Button 
              className="h-14 px-8 rounded-full text-white font-bold text-lg"
              style={{ backgroundColor: COLORS.teal }}
              data-testid="button-about-cta"
            >
              Get In Touch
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

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>About MetaWare | Digital Marketing Agency in Dubai & Mumbai | 7+ Years</title>
        <meta name="description" content="MetaWare is a digital marketing and IT agency with 7+ years of experience serving brands in Dubai, UAE, Qatar, and India. Meet our team of strategists, technologists, and consultants." />
        <link rel="canonical" href="https://metawareai.io/about" />
        <link rel="alternate" hreflang="en-ae" href="https://metawareai.io/about" />
        <link rel="alternate" hreflang="en-in" href="https://metawareai.io/about" />
        <link rel="alternate" hreflang="en-qa" href="https://metawareai.io/about" />
        <link rel="alternate" hreflang="en-sa" href="https://metawareai.io/about" />
        <link rel="alternate" hreflang="en" href="https://metawareai.io/about" />
        <meta name="geo.region" content="AE-DU" />
        <meta name="geo.placename" content="Dubai" />
        <meta property="og:title" content="About MetaWare | Digital Marketing Agency in Dubai & Mumbai" />
        <meta property="og:description" content="7+ years helping 60+ clients achieve digital growth across Dubai, the UAE, and India. Meet our team." />
        <meta property="og:url" content="https://metawareai.io/about" />
        <script type="application/ld+json">{`{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://metawareai.io/"},
            {"@type": "ListItem", "position": 2, "name": "About", "item": "https://metawareai.io/about"}
          ]
        }`}</script>
      </Helmet>
      <Navigation />
      <main>
        <HeroSection />
        <StorySection />
        <ValuesSection />
        <TeamSection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
