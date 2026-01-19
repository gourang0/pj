import { Link } from "react-router-dom";
import { ArrowRight, Clock, Users, Star, Code, Palette, TrendingUp, Cpu, Layers, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Development",
    duration: "6 Months",
    students: "500+",
    rating: 4.9,
    price: "₹22,500",
    popular: true,
    icon: Layers,
    description: "Master MERN/MEAN stack with live projects and industry mentorship.",
    href: "/courses/fullstack",
    large: true,
    gradient: "from-secondary/20 via-secondary/5 to-transparent",
    pattern: "mesh",
  },
  {
    id: 2,
    title: "Digital Marketing",
    category: "Marketing",
    duration: "3 Months",
    students: "600+",
    rating: 4.9,
    price: "₹18,500",
    popular: true,
    icon: TrendingUp,
    description: "SEO, Social Media, Google Ads & Analytics mastery.",
    href: "/courses/digital-marketing",
    large: false,
    gradient: "from-accent/15 via-accent/5 to-transparent",
    pattern: "dots",
  },
  {
    id: 3,
    title: "Python & Django",
    category: "Development",
    duration: "6 Months",
    students: "450+",
    rating: 4.8,
    price: "₹22,500",
    popular: false,
    icon: Code,
    description: "Backend development with Python frameworks.",
    href: "/courses/python",
    large: false,
    gradient: "from-primary/10 via-primary/5 to-transparent",
    pattern: "grid",
  },
  {
    id: 4,
    title: "React JS Training",
    category: "Frontend",
    duration: "3-6 Months",
    students: "380+",
    rating: 4.8,
    price: "₹12,500",
    popular: true,
    icon: Cpu,
    description: "Modern React with hooks, state management & routing.",
    href: "/courses/react",
    large: false,
    gradient: "from-secondary/15 via-transparent to-transparent",
    pattern: "mesh",
  },
  {
    id: 5,
    title: "Graphic Design",
    category: "Design",
    duration: "6 Months",
    students: "300+",
    rating: 4.8,
    price: "₹18,500",
    popular: false,
    icon: Palette,
    description: "Photoshop, Illustrator, Figma & portfolio building.",
    href: "/courses/graphic-design",
    large: false,
    gradient: "from-accent/10 via-transparent to-transparent",
    pattern: "dots",
  },
  {
    id: 6,
    title: "Java Professional",
    category: "Development",
    duration: "6 Months",
    students: "420+",
    rating: 4.7,
    price: "₹22,500",
    popular: false,
    icon: Database,
    description: "Core & Advanced Java, Oracle, Servlets & JSP.",
    href: "/courses/java",
    large: false,
    gradient: "from-primary/8 via-transparent to-transparent",
    pattern: "grid",
  },
];

const CoursesSection = () => {
  return (
    <section className="section-spacing relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />

      <div className="container relative">
        <AnimatedSection animation="fade-up" className="mb-12 text-center max-w-2xl mx-auto">
          <Badge variant="secondary" className="mb-6 rounded-full px-4 py-1.5">
            Industry-Aligned Courses
          </Badge>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
            Launch Your
            <br />
            <span className="italic gradient-text-hero">Tech Career</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Hands-on training with real projects and guaranteed placement support.
          </p>
        </AnimatedSection>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <Link
                key={course.id}
                to={course.href}
                className={`bento-item group ${course.large ? 'bento-large' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background pattern */}
                <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-60`} />
                {course.pattern === 'grid' && (
                  <div className="absolute inset-0 bg-grid-pattern opacity-30" />
                )}
                {course.pattern === 'mesh' && (
                  <div className="absolute inset-0 bg-mesh-gradient opacity-50" />
                )}
                {course.pattern === 'dots' && (
                  <div 
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: 'radial-gradient(circle, hsl(var(--foreground) / 0.15) 1px, transparent 1px)',
                      backgroundSize: '20px 20px'
                    }}
                  />
                )}

                {/* Content */}
                <div className="relative z-10">
                  {course.popular && (
                    <div className="absolute -top-2 -right-2">
                      <Badge className="bg-secondary text-secondary-foreground rounded-full shadow-sm">
                        Popular
                      </Badge>
                    </div>
                  )}
                  
                  <div className="mb-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-secondary/20">
                      <Icon className="w-6 h-6 text-secondary" />
                    </div>
                    <Badge variant="outline" className="text-xs rounded-full">
                      {course.category}
                    </Badge>
                  </div>

                  <h3 className="font-serif text-xl lg:text-2xl font-semibold text-foreground group-hover:text-secondary transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {course.description}
                  </p>

                  <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="h-4 w-4" />
                      {course.students}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      {course.rating}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="font-serif text-xl font-bold text-foreground">
                      {course.price}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-medium text-secondary group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-full px-8"
            asChild
          >
            <Link to="/courses" className="flex items-center gap-2">
              View All Courses 
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;