import { GraduationCap, Laptop, Users, Award, Briefcase, BookOpen } from "lucide-react";
import { AnimatedSection, StaggerContainer, Reveal } from "@/components/ui/AnimatedSection";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Trainers",
    description: "Learn from industry professionals with years of real-world experience in top tech companies.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Laptop,
    title: "Hands-on Projects",
    description: "Work on 30+ live projects including major applications that you can add to your portfolio.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: BookOpen,
    title: "Modern Curriculum",
    description: "Industry-aligned syllabus updated regularly to match current market demands and technologies.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Users,
    title: "Small Batch Sizes",
    description: "Personalized attention with limited students per batch for effective learning experience.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Briefcase,
    title: "100% Placement Support",
    description: "Dedicated placement cell with 300+ industry partners to help you land your dream job.",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Award,
    title: "Certified Programs",
    description: "Industry-recognized certificates and internship experience letters upon course completion.",
    color: "bg-accent/10 text-accent",
  },
];

const FeaturesSection = () => {
  return (
    <section className="bg-muted section-spacing relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-accent to-secondary" />
      <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-secondary/5 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full bg-accent/5 blur-3xl" />

      <div className="container relative">
        <AnimatedSection animation="fade-up" className="mb-12 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Why Choose <span className="gradient-text-hero italic">Projection</span>?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            We provide more than just education – we prepare you for a successful career in the tech industry.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" staggerDelay={0.1}>
          {features.map((feature, index) => (
            <Reveal key={feature.title} direction={index % 2 === 0 ? "left" : "right"}>
              <div
                className="group rounded-3xl bg-card p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-card-hover border border-transparent hover:border-secondary/20"
              >
                <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-secondary transition-colors">
                  {feature.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default FeaturesSection;
