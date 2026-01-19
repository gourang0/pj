import { useEffect, useState, useRef } from "react";
import { Users, Award, Building2, Briefcase } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const stats = [
  {
    icon: Users,
    value: 4100,
    suffix: "+",
    label: "Students Trained",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Award,
    value: 1283,
    suffix: "+",
    label: "Enrolled Students",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: Briefcase,
    value: 835,
    suffix: "+",
    label: "Successful Placements",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Building2,
    value: 300,
    suffix: "+",
    label: "Industry Partners",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
];

const useCountUp = (end: number, duration: number = 2000, start: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);

  return count;
};

const StatCard = ({ stat, index, isVisible }: { stat: typeof stats[0]; index: number; isVisible: boolean }) => {
  const count = useCountUp(stat.value, 2000, isVisible);
  
  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover md:p-8 border border-transparent hover:border-secondary/20"
      style={{ 
        animationDelay: `${index * 150}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`
      }}
    >
      {/* Animated background circle */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-muted opacity-50 transition-all duration-500 group-hover:scale-150 group-hover:opacity-30" />
      
      {/* Glow effect on hover */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${stat.bgColor} blur-xl`} />
      
      <div className={`relative mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl ${stat.bgColor} ${stat.color} transition-transform duration-300 group-hover:scale-110`}>
        <stat.icon className="h-7 w-7" />
      </div>
      <p className={`font-heading text-4xl font-bold text-foreground md:text-5xl transition-colors duration-300 group-hover:${stat.color}`}>
        {count.toLocaleString()}{stat.suffix}
      </p>
      <p className="mt-2 text-muted-foreground">{stat.label}</p>
    </div>
  );
};

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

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
      {/* Parallax background elements */}
      <div 
        className="absolute top-1/4 -left-20 w-40 h-40 rounded-full bg-secondary/10 blur-3xl"
        style={{ transform: `translateY(${scrollY * 0.05}px)` }}
      />
      <div 
        className="absolute bottom-1/4 -right-20 w-40 h-40 rounded-full bg-accent/10 blur-3xl"
        style={{ transform: `translateY(${scrollY * -0.05}px)` }}
      />

      <div className="container relative">
        <AnimatedSection animation="fade-up" className="mb-12 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Trusted by <span className="gradient-text-hero italic">Thousands</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Since 2014, we've been empowering students with industry-relevant skills and helping them build successful careers in technology.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
