import { useEffect, useRef, useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale" | "zoom";
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
}

const animationClasses = {
  "fade-up": {
    hidden: "opacity-0 translate-y-12",
    visible: "opacity-100 translate-y-0",
  },
  "fade-in": {
    hidden: "opacity-0",
    visible: "opacity-100",
  },
  "slide-left": {
    hidden: "opacity-0 -translate-x-12",
    visible: "opacity-100 translate-x-0",
  },
  "slide-right": {
    hidden: "opacity-0 translate-x-12",
    visible: "opacity-100 translate-x-0",
  },
  scale: {
    hidden: "opacity-0 scale-90",
    visible: "opacity-100 scale-100",
  },
  zoom: {
    hidden: "opacity-0 scale-75",
    visible: "opacity-100 scale-100",
  },
};

export const AnimatedSection = ({
  children,
  className,
  animation = "fade-up",
  delay = 0,
  duration = 700,
  threshold = 0.1,
  once = true,
}: AnimatedSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, once]);

  const { hidden, visible } = animationClasses[animation];

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all ease-out will-change-transform",
        isVisible ? visible : hidden,
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

// Stagger children animation wrapper
interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  baseDelay?: number;
  animation?: "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale" | "zoom";
}

export const StaggerContainer = ({
  children,
  className,
  staggerDelay = 100,
  baseDelay = 0,
  animation = "fade-up",
}: StaggerContainerProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const { hidden, visible } = animationClasses[animation];

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children)
        ? children.map((child, index) => (
            <div
              key={index}
              className={cn(
                "transition-all duration-700 ease-out will-change-transform",
                isVisible ? visible : hidden
              )}
              style={{
                transitionDelay: `${baseDelay + index * staggerDelay}ms`,
              }}
            >
              {child}
            </div>
          ))
        : children}
    </div>
  );
};

// Parallax wrapper
interface ParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export const Parallax = ({ children, speed = 0.3, className }: ParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const scrolled = window.scrollY;
        const elementTop = rect.top + scrolled;
        const viewportHeight = window.innerHeight;

        if (scrolled + viewportHeight > elementTop && scrolled < elementTop + rect.height + viewportHeight) {
          const relativeScroll = scrolled - (elementTop - viewportHeight);
          setOffset(relativeScroll * speed);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div
        className="will-change-transform"
        style={{ transform: `translateY(${offset}px)` }}
      >
        {children}
      </div>
    </div>
  );
};

// Reveal on scroll with clip-path
interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
}

export const Reveal = ({ children, className, direction = "up" }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const clipPaths = {
    up: {
      hidden: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
      visible: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
    },
    down: {
      hidden: "polygon(0 0, 100% 0, 100% 0, 0 0)",
      visible: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
    },
    left: {
      hidden: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
      visible: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
    },
    right: {
      hidden: "polygon(0 0, 0 0, 0 100%, 0 100%)",
      visible: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
    },
  };

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <div
        className="transition-all duration-1000 ease-out"
        style={{
          clipPath: isVisible ? clipPaths[direction].visible : clipPaths[direction].hidden,
        }}
      >
        {children}
      </div>
    </div>
  );
};
