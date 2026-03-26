import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedLabel, AnimatedHeading } from "@/components/animated-text";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    quote:
      "I have had a very pleasant experience working with MetaMana. They have new and fresh ideas that they execute beautifully. They have always come through for any of our digital needs. Would 100% recommend them.",
    author: "Tanisha Jain",
    role: "CEO",
    company: "Thiyah",
    initials: "TJ",
    rating: 5,
  },
  {
    quote:
      "I have worked with the team for almost a year now and am extremely pleased with the results that they have shown. They are extremely hands-on and our growth is a testament to that.",
    author: "Dev Mehta",
    role: "Director",
    company: "FRR Forex",
    initials: "DM",
    rating: 5,
  },
  {
    quote:
      "It was a pleasure to work with MetaMana and their team. They are incredibly creative, designing and posting unique and engaging posts on all my social media platforms. All this was accomplished with great professionalism and amazingly reasonable pricing.",
    author: "Linda Gartz",
    role: "Author",
    company: "Award-winning Author",
    initials: "LG",
    rating: 5,
  },
  {
    quote:
      "MetaMana delivered a complete end-to-end solution that exceeded our expectations. From the initial concept to deployment, their team demonstrated exceptional technical expertise and business understanding.",
    author: "Michael Chen",
    role: "CTO",
    company: "TechStart Inc",
    initials: "MC",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      if (newDirection === 1) {
        return prev === testimonials.length - 1 ? 0 : prev + 1;
      }
      return prev === 0 ? testimonials.length - 1 : prev - 1;
    });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-gradient-to-b from-card to-background"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimatedLabel text="TESTIMONIALS" className="mb-4" />
          <AnimatedHeading
            text="What Customers Say About Us"
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
          />
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center opacity-20">
            <Quote className="w-8 h-8 text-white" />
          </div>

          <div className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute w-full"
              >
                <div className="text-center px-4">
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-primary text-primary"
                      />
                    ))}
                  </div>

                  <blockquote className="text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed mb-8 text-foreground/90">
                    "{currentTestimonial.quote}"
                  </blockquote>

                  <div className="flex flex-col items-center">
                    <Avatar className="w-16 h-16 mb-4 border-2 border-primary/20">
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-lg font-bold">
                        {currentTestimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-lg font-semibold">
                      {currentTestimonial.author}
                    </div>
                    <div className="text-muted-foreground">
                      {currentTestimonial.role} at {currentTestimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() => paginate(-1)}
              data-testid="button-testimonial-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "w-8 bg-gradient-to-r from-primary to-accent"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  data-testid={`button-testimonial-dot-${index}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => paginate(1)}
              data-testid="button-testimonial-next"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
