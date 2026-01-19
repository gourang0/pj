import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection, Reveal, StaggerContainer } from "@/components/ui/AnimatedSection";
import { useEffect, useRef, useState } from "react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: ["05, Shayam Plaza, Patwardhan Marg,", "(behind Grace Church), Dewas, MP - 455001"],
    color: "bg-primary/10 text-primary",
    href: null,
  },
  {
    icon: Phone,
    title: "Phone",
    content: ["+91 8878608090", "+91 9617569993 (WhatsApp)"],
    color: "bg-secondary/10 text-secondary",
    href: ["tel:+918878608090", "tel:+919617569993"],
  },
  {
    icon: Mail,
    title: "Email",
    content: ["hr@projectiononline.com"],
    color: "bg-accent/10 text-accent",
    href: ["mailto:hr@projectiononline.com"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    content: ["Monday - Saturday: 9:00 AM - 7:00 PM", "Sunday: Closed"],
    color: "bg-primary/10 text-primary",
    href: null,
  },
];

const ContactCTASection = () => {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setScrollY(window.scrollY);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-muted section-spacing overflow-hidden">
      {/* Parallax decorative elements */}
      <div 
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-secondary/10 blur-3xl"
        style={{ transform: `translateY(${scrollY * 0.04}px)` }}
      />
      <div 
        className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-accent/10 blur-3xl"
        style={{ transform: `translateY(${scrollY * -0.04}px)` }}
      />

      <div className="container relative">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Info */}
          <div>
            <AnimatedSection animation="fade-up">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                Visit Our <span className="gradient-text-hero italic">Campus</span>
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Come experience our state-of-the-art facilities and meet our expert trainers. We're located in the heart of Dewas, Madhya Pradesh.
              </p>
            </AnimatedSection>

            <StaggerContainer className="mt-10 space-y-6" staggerDelay={0.15}>
              {contactInfo.map((item, index) => (
                <Reveal key={item.title} direction="left">
                  <div className="flex items-start gap-4 group">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${item.color} transition-transform duration-300 group-hover:scale-110`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <div className="mt-1 text-muted-foreground">
                        {item.content.map((line, i) => (
                          item.href && item.href[i] ? (
                            <a
                              key={i}
                              href={item.href[i]}
                              className="block hover:text-secondary transition-colors"
                            >
                              {line}
                            </a>
                          ) : (
                            <p key={i}>{line}</p>
                          )
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </StaggerContainer>

            <AnimatedSection animation="fade-up" delay={0.5} className="mt-10">
              <Button variant="secondary" size="lg" className="rounded-full" asChild>
                <Link to="/contact">
                  Get Directions
                  <MapPin className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </AnimatedSection>
          </div>

          {/* Map with parallax wrapper */}
          <AnimatedSection animation="scale" className="relative">
            <div 
              className="overflow-hidden rounded-3xl shadow-lg border border-border/50"
              style={{ transform: `translateY(${scrollY * -0.02}px)` }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.0!2d76.05!3d22.96!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDU3JzM2LjAiTiA3NsKwMDMnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Projection Education Network Location"
                className="h-full min-h-[400px] w-full"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ContactCTASection;
