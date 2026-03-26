import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Mail, Phone, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { SiInstagram, SiFacebook, SiLinkedin } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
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
    <section className="pt-32 pb-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-bold tracking-wider mb-4" style={{ color: COLORS.teal }}>CONTACT US</p>
          <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8" style={{ color: COLORS.black }}>
            LET'S BUILD
            <br />
            <span style={{ color: COLORS.teal }}>SOMETHING GREAT</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to take your brand to the next level? Whether you're in Dubai, Abu Dhabi, or Mumbai — we'd love to hear about your project. Reach out and let's start a conversation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ContactFormSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/contact", formData);
      setIsSubmitted(true);
      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", company: "", message: "" });
      }, 4000);
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again or email us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactDetails = [
    {
      icon: Mail,
      label: "Email Us",
      value: "marketing@metawareit.com",
      href: "mailto:marketing@metawareit.com",
    },
    {
      icon: Phone,
      label: "Call Us",
      value: "+971 56 140 8634",
      href: "tel:+971561408634",
    },
    {
      icon: MapPin,
      label: "Mumbai, India",
      value: "Mumbai, Maharashtra, India",
      href: "#",
    },
    {
      icon: MapPin,
      label: "UAE",
      value: "Dubai | Ras Al Khaimah",
      href: "#",
    },
  ];

  return (
    <section className="pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-8" style={{ color: COLORS.blue }}>
              Send us a message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-600">
                    Name *
                  </label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="h-14 px-5 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-[#2F8F9D] text-base"
                    data-testid="input-contact-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-600">
                    Email *
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="h-14 px-5 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-[#2F8F9D] text-base"
                    data-testid="input-contact-email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-600">
                  Company
                </label>
                <Input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company (optional)"
                  className="h-14 px-5 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-[#2F8F9D] text-base"
                  data-testid="input-contact-company"
                />
              </div>

              <div>
                <label className="block text-sm font-bold uppercase tracking-wider mb-2 text-gray-600">
                  Message *
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  required
                  rows={6}
                  className="px-5 py-4 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-[#2F8F9D] text-base resize-none"
                  data-testid="input-contact-message"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="h-14 px-10 rounded-full text-white font-bold text-lg w-full sm:w-auto"
                style={{ backgroundColor: COLORS.blue }}
                data-testid="button-contact-submit"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                ) : isSubmitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Sent Successfully!
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowUpRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-8" style={{ color: COLORS.blue }}>
                Get in touch
              </h2>

              <div className="space-y-8 mb-12">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon;
                  return (
                    <a
                      key={detail.label}
                      href={detail.href}
                      className="flex items-start gap-5 group"
                      data-testid={`link-contact-${detail.label.toLowerCase().replace(/ /g, "-")}`}
                    >
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform"
                        style={{ backgroundColor: COLORS.teal }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold uppercase tracking-wider mb-1" style={{ color: COLORS.teal }}>
                          {detail.label}
                        </p>
                        <p className="text-lg font-medium text-gray-700">
                          {detail.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div
              className="rounded-2xl p-8 sm:p-10"
              style={{ backgroundColor: COLORS.blue }}
            >
              <h3 className="text-xl font-black text-white mb-3">Follow Us</h3>
              <p className="text-white/70 mb-6">
                Stay updated with our latest work and insights.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/metaware.agency"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  aria-label="MetaWare on Instagram"
                  data-testid="link-contact-instagram"
                >
                  <SiInstagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/metaware.agency"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  aria-label="MetaWare on Facebook"
                  data-testid="link-contact-facebook"
                >
                  <SiFacebook className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/metaware-agency"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  aria-label="MetaWare on LinkedIn"
                  data-testid="link-contact-linkedin"
                >
                  <SiLinkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const pins = [
  { name: "Mumbai", country: "India", coordinates: [72.88, 19.08] as [number, number] },
  { name: "Bangalore", country: "India", coordinates: [77.59, 12.97] as [number, number] },
  { name: "Dubai", country: "UAE", coordinates: [55.27, 25.20] as [number, number] },
  { name: "Ras Al Khaimah", country: "UAE", coordinates: [55.98, 25.79] as [number, number] },
  { name: "Doha", country: "Qatar", coordinates: [51.53, 25.29] as [number, number] },
];

function MapSection() {
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const projectionConfig = isMobile
    ? { scale: 750, center: [65, 20] as [number, number] }
    : { scale: 400, center: [63, 22] as [number, number] };

  return (
    <section className="py-12 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 md:gap-8"
        >
          <div className="md:col-span-1 flex flex-col justify-center">
            <p className="font-bold tracking-wider mb-3 text-sm" style={{ color: COLORS.teal }}>OUR PRESENCE</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4" style={{ color: COLORS.blue }}>
              Serving Markets Without Borders
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-6">
              Operating across time zones and geographies, we collaborate with brands from India and the Middle East to North America and beyond.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-2 md:space-y-0">
              {pins.map((pin) => (
                <div
                  key={pin.name}
                  className="flex items-center gap-2 transition-opacity duration-200"
                  style={{ opacity: hoveredPin && hoveredPin !== pin.name ? 0.3 : 1 }}
                >
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS.teal }} />
                  <span className="font-medium text-sm" style={{ color: COLORS.black }}>{pin.name}</span>
                  <span className="text-gray-400 text-xs">— {pin.country}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 rounded-2xl overflow-hidden border border-gray-100 h-56 sm:h-72 md:h-auto" style={{ backgroundColor: "#f8fafc" }}>
            <ComposableMap
              projection="geoMercator"
              projectionConfig={projectionConfig}
              style={{ width: "100%", height: "100%" }}
            >
              <Geographies geography={GEO_URL}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="#e2e8f0"
                      stroke="#ffffff"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: "none" },
                        hover: { outline: "none", fill: "#cbd5e1" },
                        pressed: { outline: "none" },
                      }}
                    />
                  ))
                }
              </Geographies>

              {pins.map((pin) => (
                <Marker
                  key={pin.name}
                  coordinates={pin.coordinates}
                  onMouseEnter={() => setHoveredPin(pin.name)}
                  onMouseLeave={() => setHoveredPin(null)}
                >
                  <motion.circle
                    r={hoveredPin === pin.name ? 8 : 5}
                    fill={COLORS.teal}
                    stroke="#ffffff"
                    strokeWidth={1.5}
                    style={{ cursor: "pointer" }}
                    animate={{ r: hoveredPin === pin.name ? 8 : 5 }}
                    transition={{ duration: 0.2 }}
                  />
                  <motion.circle
                    r={hoveredPin === pin.name ? 16 : 10}
                    fill={COLORS.teal}
                    opacity={0.2}
                    animate={{ r: hoveredPin === pin.name ? 16 : 10, opacity: hoveredPin === pin.name ? 0.3 : 0.15 }}
                    transition={{ duration: 0.2 }}
                  />
                </Marker>
              ))}
            </ComposableMap>
          </div>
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

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Contact MetaWare Dubai & Mumbai | Digital Marketing Agency UAE</title>
        <meta name="description" content="Contact MetaWare for digital marketing, web development, and IT solutions. Offices in Dubai, Ras Al Khaimah, and Mumbai. Serving the UAE, Qatar, Saudi Arabia, and the Gulf. Email: marketing@metawareit.com" />
        <link rel="canonical" href="https://metawareai.io/contact" />
        <link rel="alternate" hreflang="en-ae" href="https://metawareai.io/contact" />
        <link rel="alternate" hreflang="en-in" href="https://metawareai.io/contact" />
        <link rel="alternate" hreflang="en-qa" href="https://metawareai.io/contact" />
        <link rel="alternate" hreflang="en-sa" href="https://metawareai.io/contact" />
        <link rel="alternate" hreflang="en" href="https://metawareai.io/contact" />
        <meta name="geo.region" content="AE-DU" />
        <meta name="geo.placename" content="Dubai" />
        <meta property="og:title" content="Contact MetaWare Dubai & Mumbai | Digital Marketing Agency" />
        <meta property="og:description" content="Get in touch for digital marketing and IT solutions. Offices in Dubai and Mumbai, serving the UAE and Gulf." />
        <meta property="og:url" content="https://metawareai.io/contact" />
        <script type="application/ld+json">{`{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "MetaWare - Digital Marketing Agency Dubai",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Dubai",
            "addressRegion": "Dubai",
            "addressCountry": "AE"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "25.20",
            "longitude": "55.27"
          },
          "url": "https://metawareai.io/contact",
          "telephone": "+971-56-140-8634",
          "email": "marketing@metawareit.com",
          "priceRange": "$$",
          "areaServed": ["United Arab Emirates", "Qatar", "Saudi Arabia", "India"]
        }`}</script>
        <script type="application/ld+json">{`{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://metawareai.io/"},
            {"@type": "ListItem", "position": 2, "name": "Contact", "item": "https://metawareai.io/contact"}
          ]
        }`}</script>
      </Helmet>
      <Navigation />
      <main>
        <HeroSection />
        <ContactFormSection />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}
