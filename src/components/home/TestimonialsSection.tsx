import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Software Developer at TCS",
    course: "Fullstack Development",
    content: "The training at Projection was exceptional. The hands-on projects and placement support helped me land my dream job at TCS within a month of completing the course.",
    avatar: "PS",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Digital Marketing Manager",
    course: "Digital Marketing",
    content: "I learned everything from SEO to Google Ads. The practical approach and industry exposure made all the difference. Highly recommend for anyone looking to break into digital marketing.",
    avatar: "RV",
  },
  {
    id: 3,
    name: "Anjali Patel",
    role: "Frontend Developer at Infosys",
    course: "React JS Training",
    content: "The React course was comprehensive and up-to-date. The mentors were always available to help. Got placed at Infosys right after completing my internship here.",
    avatar: "AP",
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "Java Developer at Wipro",
    course: "Java Training",
    content: "Projection's Java program covered everything from basics to advanced concepts. The live projects were challenging and prepared me well for the industry.",
    avatar: "VS",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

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

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="relative section-spacing overflow-hidden bg-background">
      {/* Parallax background decoration */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary/5 blur-3xl"
        style={{ transform: `translateY(${scrollY * 0.03}px)` }}
      />
      <div 
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent/5 blur-3xl"
        style={{ transform: `translateY(${scrollY * -0.03}px)` }}
      />

      <div className="container relative">
        <AnimatedSection animation="fade-up" className="mb-12 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Student <span className="gradient-text-hero italic">Success Stories</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Hear from our alumni who have successfully launched their tech careers.
          </p>
        </AnimatedSection>

        <AnimatedSection animation="scale" className="relative mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-3xl bg-card shadow-lg border border-border/50">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 p-10 md:p-14"
                >
                  <div className="flex flex-col items-center text-center">
                    <Quote className="mb-6 h-12 w-12 text-secondary opacity-50" />
                    <p className="text-lg leading-relaxed text-foreground md:text-xl font-serif italic">
                      "{testimonial.content}"
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-accent text-lg font-semibold text-secondary-foreground shadow-lg">
                        {testimonial.avatar}
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        <p className="text-xs text-secondary">{testimonial.course}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-full hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "w-8 bg-secondary"
                      : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-full hover:bg-secondary hover:text-secondary-foreground hover:border-secondary transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TestimonialsSection;
