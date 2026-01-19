import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

interface Student {
  id: number;
  name: string;
  company: string;
  position: string;
  salary: string;
  image: string;
  batch: string;
}

const topStudents: Student[] = [
  {
    id: 1,
    name: "Priya Sharma",
    company: "Google",
    position: "Senior Developer",
    salary: "₹45 LPA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    batch: "2023",
  },
  {
    id: 2,
    name: "Arjun Patel",
    company: "Microsoft",
    position: "Full Stack Engineer",
    salary: "₹42 LPA",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    batch: "2023",
  },
  {
    id: 3,
    name: "Neha Gupta",
    company: "Amazon",
    position: "Solutions Architect",
    salary: "₹48 LPA",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    batch: "2024",
  },
  {
    id: 4,
    name: "Rahul Singh",
    company: "Apple",
    position: "iOS Developer",
    salary: "₹50 LPA",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    batch: "2024",
  },
  {
    id: 5,
    name: "Anjali Verma",
    company: "Meta",
    position: "Frontend Engineer",
    salary: "₹46 LPA",
    image: "https://images.unsplash.com/photo-1517849845537-1d51a20414de?w=400&h=400&fit=crop",
    batch: "2023",
  },
  {
    id: 6,
    name: "Vikram Kumar",
    company: "Adobe",
    position: "UI/UX Designer",
    salary: "₹38 LPA",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    batch: "2024",
  },
];

export default function TopPlacedStudents() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  // Show 4 students at a time
  const studentsPerGroup = 4;
  const groupCount = Math.ceil(topStudents.length / studentsPerGroup);

  const currentGroup = topStudents.slice(
    (currentIndex % groupCount) * studentsPerGroup,
    ((currentIndex % groupCount) + 1) * studentsPerGroup
  );

  useEffect(() => {
    if (!autoRotate) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % groupCount);
    }, 5000); // Auto-rotate every 5 seconds

    return () => clearInterval(timer);
  }, [autoRotate, groupCount]);

  const handleNext = () => {
    setAutoRotate(false);
    setCurrentIndex((prev) => (prev + 1) % groupCount);
  };

  const handlePrev = () => {
    setAutoRotate(false);
    setCurrentIndex((prev) => (prev - 1 + groupCount) % groupCount);
  };

  return (
    <section className="relative py-12 md:py-16 overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      <div className="absolute top-10 right-0 w-[300px] h-[300px] rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-accent/5 blur-3xl" />

      <div className="container relative">
        <AnimatedSection animation="fade-up" className="mb-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Our Top <span className="gradient-text-hero italic">Placed Students</span> (2024)
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Meet our star achievers who've secured amazing positions at top tech companies worldwide.
          </p>
        </AnimatedSection>

        {/* Students Carousel */}
        <div className="relative">
          {/* Students Grid */}
          <div className="grid gap-4 md:gap-6 lg:grid-cols-4 mb-6">
            {currentGroup.map((student, index) => (
              <div
                key={student.id}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-card to-muted p-4 shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl border border-border/50 animate-scale-in"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Background glow */}
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-secondary/20 blur-2xl transition-all duration-500 group-hover:scale-150" />

                {/* Student Image */}
                <div className="relative mb-3 overflow-hidden rounded-lg">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                {/* Student Info */}
                <div className="relative">
                  <h3 className="font-serif text-lg font-bold text-foreground">{student.name}</h3>
                  
                  <div className="mt-1.5 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-secondary truncate">{student.company}</span>
                      <span className="inline-flex rounded-full bg-accent/20 px-1.5 py-0.5 text-xs font-semibold text-accent flex-shrink-0">
                        {student.batch}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{student.position}</p>
                  </div>

                  {/* Salary Badge */}
                  <div className="mt-3 rounded-lg bg-gradient-to-r from-secondary/20 to-accent/20 p-2 text-center">
                    <p className="text-xs text-muted-foreground">Package</p>
                    <p className="font-bold text-sm text-secondary">{student.salary}</p>
                  </div>
                </div>

                {/* Accent line */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-secondary to-accent transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-3">
            <Button
              onClick={handlePrev}
              variant="outline"
              size="icon"
              className="rounded-full h-8 w-8 hover:bg-secondary/10 hover:border-secondary/50 transition-all"
              onMouseEnter={() => setAutoRotate(false)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* Pagination dots */}
            <div className="flex gap-1.5">
              {Array.from({ length: groupCount }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setAutoRotate(false);
                    setCurrentIndex(idx);
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    idx === currentIndex % groupCount
                      ? "w-6 h-1.5 bg-secondary"
                      : "w-1.5 h-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={handleNext}
              variant="outline"
              size="icon"
              className="rounded-full h-8 w-8 hover:bg-secondary/10 hover:border-secondary/50 transition-all"
              onMouseEnter={() => setAutoRotate(false)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Auto-rotate indicator */}
          {autoRotate && (
            <div className="mt-3 text-center text-xs text-muted-foreground">
              Auto-rotating · Hover to pause
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
