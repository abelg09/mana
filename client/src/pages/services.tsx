import { motion } from "framer-motion";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Target, TrendingUp, Mail, Search, Globe, Smartphone, Code, Megaphone, BarChart3, Users, Zap } from "lucide-react";
import { SiInstagram, SiFacebook, SiLinkedin } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import metawareLogo from "@assets/Screenshot_2026-02-24_at_22.29.12-removebg-preview_1771957785047.png";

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
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>OUR SERVICES</p>
          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8" style={{ color: COLORS.black }}>
            SOLUTIONS THAT
            <br />
            <span style={{ color: COLORS.teal }}>DRIVE GROWTH</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From Dubai to Mumbai, we deliver comprehensive marketing, technology, and growth solutions tailored to businesses across the UAE and India.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function MarketingServices() {
  const services = [
    { 
      icon: Target, 
      title: "PPC Advertising", 
      description: "Strategic pay-per-click campaigns across Google, Meta, and LinkedIn — driving qualified traffic for businesses in Dubai, Abu Dhabi, and across the Gulf.",
      features: ["Google Ads", "Meta Ads", "LinkedIn Ads", "Display Networks"]
    },
    { 
      icon: Megaphone, 
      title: "Social Media Marketing", 
      description: "Build your brand presence across all major platforms. We manage social media for businesses in the UAE, Qatar, India, and beyond.",
      features: ["Content Strategy", "Community Management", "Influencer Marketing", "Paid Social"]
    },
    { 
      icon: Search, 
      title: "SEO Optimization", 
      description: "Dominate search results in Dubai and the Gulf with proven SEO strategies tailored to GCC markets.",
      features: ["Technical SEO", "Content Optimization", "Link Building", "Local SEO"]
    },
    { 
      icon: Mail, 
      title: "Email Marketing", 
      description: "Nurture leads and drive conversions with targeted email campaigns designed for Middle East and Indian audiences.",
      features: ["Campaign Design", "Automation Flows", "A/B Testing", "Analytics"]
    },
  ];

  return (
    <section className="py-24" style={{ backgroundColor: COLORS.blue }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>DIGITAL MARKETING</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
            MARKETING THAT CONVERTS
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: COLORS.teal }}
              >
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span 
                    key={feature}
                    className="px-3 py-1 rounded-full text-sm text-white/70 border border-white/20"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechnologyServices() {
  const services = [
    { 
      icon: Globe, 
      title: "Web Development", 
      description: "Custom websites and web applications built with modern technologies for optimal performance.",
      features: ["React/Next.js", "E-commerce", "CMS Solutions", "Progressive Web Apps"]
    },
    { 
      icon: Smartphone, 
      title: "Mobile App Development", 
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      features: ["iOS Development", "Android Development", "React Native", "Flutter"]
    },
    { 
      icon: Code, 
      title: "Custom Software", 
      description: "Tailored software solutions designed to streamline your business operations.",
      features: ["Enterprise Apps", "API Development", "Cloud Solutions", "Integrations"]
    },
    { 
      icon: BarChart3, 
      title: "Data & Analytics", 
      description: "Transform your data into actionable insights with advanced analytics solutions.",
      features: ["Business Intelligence", "Data Visualization", "Predictive Analytics", "Reporting"]
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>TECHNOLOGY</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight" style={{ color: COLORS.black }}>
            BUILD FOR THE FUTURE
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl border border-gray-200 hover:border-gray-300 transition-colors group"
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: index % 2 === 0 ? COLORS.blue : COLORS.teal }}
              >
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: COLORS.black }}>{service.title}</h3>
              <p className="text-gray-500 mb-6">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span 
                    key={feature}
                    className="px-3 py-1 rounded-full text-sm border"
                    style={{ borderColor: COLORS.teal, color: COLORS.teal }}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    { number: "01", title: "Discovery", description: "We dive deep into your business, goals, and challenges to understand your unique needs." },
    { number: "02", title: "Strategy", description: "Our team crafts a tailored strategy combining the right mix of services for maximum impact." },
    { number: "03", title: "Execution", description: "We bring the strategy to life with meticulous attention to detail and quality." },
    { number: "04", title: "Optimization", description: "Continuous monitoring and refinement ensure sustained growth and performance." },
  ];

  return (
    <section className="py-24" style={{ backgroundColor: COLORS.black }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>OUR PROCESS</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
            HOW WE WORK
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-4xl md:text-6xl font-black mb-4" style={{ color: COLORS.teal }}>{step.number}</p>
              <h3 className="text-lg md:text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm md:text-base">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  const reasons = [
    { icon: TrendingUp, title: "Proven Results", description: "200+ successful projects with measurable ROI" },
    { icon: Users, title: "Expert Team", description: "20+ specialists across marketing and technology" },
    { icon: Zap, title: "Agile Approach", description: "Fast iterations and responsive to your needs" },
    { icon: Target, title: "Custom Solutions", description: "Tailored strategies, not one-size-fits-all" },
  ];

  return (
    <section className="py-24" style={{ backgroundColor: COLORS.teal }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
            WHY CHOOSE US
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                <reason.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-white mb-2">{reason.title}</h3>
              <p className="text-white/70 text-sm md:text-base">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GulfSection() {
  const features = [
    {
      title: "GCC Market Expertise",
      description: "We understand consumer behavior, cultural nuances, and business regulations across the UAE, Saudi Arabia, Qatar, and beyond.",
    },
    {
      title: "Multilingual Campaigns",
      description: "Reach Arabic and English-speaking audiences with campaigns crafted for maximum engagement in the Gulf.",
    },
    {
      title: "India-Gulf Corridor",
      description: "Leverage our offices in Mumbai and presence in Dubai for seamless cross-border digital strategies.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>SERVING THE GULF</p>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6" style={{ color: COLORS.black }}>
            WHY BUSINESSES IN THE UAE CHOOSE METAWARE
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From startups in Dubai to enterprises in Riyadh, we understand the unique dynamics of the GCC market. Our team combines deep regional insight with global best practices to deliver digital marketing and IT solutions that resonate with Gulf audiences.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl border border-gray-200 hover:border-gray-300 transition-colors"
              data-testid={`card-gulf-feature-${index}`}
            >
              <h3 className="text-xl font-bold mb-3" style={{ color: COLORS.black }}>{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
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
            READY TO
            <br />
            GET STARTED?
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Whether you're in Dubai, Abu Dhabi, or anywhere in the Gulf — let's discuss which services are right for your business.
          </p>
          <Link href="/contact">
            <Button 
              className="h-14 px-8 rounded-full text-white font-bold text-lg"
              style={{ backgroundColor: COLORS.blue }}
              data-testid="button-services-cta"
            >
              Schedule a Consultation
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

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Digital Marketing Services Dubai | SEO, PPC, Social Media | MetaWare UAE</title>
        <meta name="description" content="Full-service digital marketing agency in Dubai and India. SEO, PPC advertising, social media marketing, web development, and branding for businesses across the UAE and GCC." />
        <link rel="canonical" href="https://metawareai.io/services" />
        <meta property="og:title" content="Digital Marketing Services Dubai | MetaWare UAE" />
        <meta property="og:description" content="SEO, PPC, social media, web development, and branding. Serving businesses in Dubai, Abu Dhabi, Qatar, and across the Gulf." />
        <meta property="og:url" content="https://metawareai.io/services" />
        <link rel="alternate" hreflang="en-ae" href="https://metawareai.io/services" />
        <link rel="alternate" hreflang="en-in" href="https://metawareai.io/services" />
        <link rel="alternate" hreflang="en-qa" href="https://metawareai.io/services" />
        <link rel="alternate" hreflang="en-sa" href="https://metawareai.io/services" />
        <link rel="alternate" hreflang="en" href="https://metawareai.io/services" />
        <meta name="geo.region" content="AE-DU" />
        <meta name="geo.placename" content="Dubai" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {"@type": "Question", "name": "What digital marketing services does MetaWare offer in Dubai?", "acceptedAnswer": {"@type": "Answer", "text": "MetaWare offers comprehensive digital marketing services in Dubai including SEO optimization, PPC advertising on Google and Meta, social media marketing, email marketing, web development, mobile app development, and brand identity design."}},
              {"@type": "Question", "name": "How much does a digital marketing agency cost in UAE?", "acceptedAnswer": {"@type": "Answer", "text": "Digital marketing costs in the UAE vary based on scope and services. MetaWare offers competitive pricing with packages tailored to startups, SMEs, and enterprises across the Gulf region. Contact us for a custom quote."}},
              {"@type": "Question", "name": "Does MetaWare serve clients in Saudi Arabia and Qatar?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, MetaWare serves clients across the entire GCC region including the UAE, Saudi Arabia, Qatar, Bahrain, Kuwait, and Oman, with a strong presence in Dubai and Mumbai."}}
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://metawareai.io/"},
              {"@type": "ListItem", "position": 2, "name": "Services", "item": "https://metawareai.io/services"}
            ]
          })}
        </script>
      </Helmet>
      <Navigation />
      <main>
        <HeroSection />
        <MarketingServices />
        <TechnologyServices />
        <ProcessSection />
        <WhyUsSection />
        <GulfSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
