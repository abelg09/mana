import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedLabel, AnimatedHeading } from "@/components/animated-text";

const caseStudy = {
  title: "NexMuv: Revolutionary Moving Platform",
  subtitle: "On-Demand Moving & Logistics Platform",
  location: "Oklahoma City, OK",
  description:
    "MetaMana delivered a complete end-to-end solution: a responsive web application, iOS and Android mobile apps, admin dashboard, partner network portal, and payment processing system.",
  challenge:
    "NexMuv founder approached us with a vision to disrupt the $86 billion moving industry. They needed a comprehensive web and mobile platform that could handle instant pricing, real-time tracking, payment processing, and connect customers with verified moving professionals.",
  achievements: [
    "Revolutionized the moving industry with transparent, fixed pricing",
    "Enabled NexMuv to process moves 10x faster than traditional methods",
    "Created the first no-credit-check financing platform for moving services",
    "Reduced customer acquisition costs by 60% through streamlined processes",
  ],
  stats: [
    { value: "300%", label: "Customer Growth" },
    { value: "50+", label: "Moving Partners" },
    { value: "99.9%", label: "Platform Uptime" },
    { value: "85%", label: "Cost Reduction" },
  ],
  technologies: [
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "AWS",
    "Stripe",
    "React Native",
  ],
};

const additionalProjects = [
  {
    title: "E-Commerce Revolution",
    category: "Web Development",
    tags: ["React", "Node.js", "Stripe"],
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    title: "HealthTech Mobile App",
    category: "Mobile App",
    tags: ["React Native", "Firebase", "AI"],
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    title: "FinTech Dashboard",
    category: "UI/UX Design",
    tags: ["Figma", "React", "Charts"],
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    title: "SaaS Marketing Platform",
    category: "Digital Marketing",
    tags: ["SEO", "PPC", "Analytics"],
    image: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
];

export function CaseStudySection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="case-studies"
      className="py-24 md:py-32 bg-gradient-to-b from-background to-card"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <AnimatedLabel text="RECENT PROJECTS" className="mb-4" />
          <AnimatedHeading
            text="Our Latest Case Studies"
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="max-w-3xl mx-auto text-lg text-muted-foreground"
          >
            We don't just stop at running ads, we aim to help businesses grow in terms of 
            sales, potential customers, and brand recognition.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-16"
        >
          <Card className="overflow-hidden border-border/50" data-testid="card-featured-case-study">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto bg-gradient-to-br from-primary via-primary/80 to-accent flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NCAwLTE4IDguMDYtMTggMThzOC4wNiAxOCAxOCAxOCAxOC04LjA2IDE4LTE4LTguMDYtMTgtMTgtMTgiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-20" />
                <div className="relative text-center p-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                    className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center"
                  >
                    <span className="text-4xl font-bold text-white">NM</span>
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {caseStudy.title}
                  </h3>
                  <p className="text-white/80 text-sm">{caseStudy.subtitle}</p>
                  <p className="text-white/60 text-sm mt-1">{caseStudy.location}</p>
                </div>
              </div>

              <div className="p-8 lg:p-12">
                <div className="mb-6">
                  <Badge variant="secondary" className="mb-4">
                    Featured Project
                  </Badge>
                  <h3 className="text-2xl font-bold mb-4">The Challenge</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {caseStudy.challenge}
                  </p>
                </div>

                <div className="mb-8">
                  <h4 className="font-semibold mb-4">Key Achievements</h4>
                  <ul className="space-y-3">
                    {caseStudy.achievements.map((achievement, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  {caseStudy.stats.map((stat, index) => (
                    <div key={stat.label} className="text-center p-4 rounded-lg bg-muted/50">
                      <div className="text-2xl font-bold text-primary">{stat.value}</div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {caseStudy.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button
                    className="bg-gradient-to-r from-primary to-accent"
                    data-testid="button-view-case-study"
                  >
                    View Full Case Study
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button variant="outline" data-testid="button-visit-platform">
                    Visit Live Platform
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {additionalProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
            >
              <Card
                className="group overflow-hidden hover-elevate cursor-pointer border-border/50"
                data-testid={`card-project-${index}`}
              >
                <div
                  className="h-48 relative"
                  style={{ background: project.image }}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-white/20 backdrop-blur-sm text-white border-0">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
