import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AnimatedSection, StaggerContainer, Parallax } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Clock,
  Users,
  Star,
  Calendar,
  Award,
  Briefcase,
  CheckCircle2,
  Play,
  Download,
  ArrowLeft,
  User,
  Mail,
  GraduationCap,
} from "lucide-react";
import EnrollmentForm from "@/components/enrollment/EnrollmentForm";

// Course data (would come from API in production)
const coursesData: Record<string, any> = {
  python: {
    id: "python",
    title: "Web Development (Python & Django)",
    subtitle: "Master Python, Django, and modern web technologies",
    category: "Development",
    duration: "6 Months",
    students: "500+",
    rating: 4.9,
    reviews: 128,
    price: "₹22,500",
    originalPrice: "₹30,000",
    icon: "🐍",
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800",
    level: "Beginner to Advanced",
    language: "Hindi & English",
    certificate: true,
    placement: true,
    description: "Comprehensive Python and Django training designed to take you from beginner to professional web developer. Learn to build scalable web applications with hands-on projects and industry best practices.",
    highlights: [
      "30+ Live Projects",
      "100% Placement Assistance",
      "Industry Expert Trainers",
      "Lifetime Access to Materials",
      "Real-time Code Reviews",
      "Interview Preparation",
    ],
    instructor: {
      name: "Amit Kumar Singh",
      role: "Senior Python Developer",
      experience: "8+ Years Experience",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
      bio: "Former developer at TCS with extensive experience in Python, Django, and cloud technologies. Passionate about teaching and has trained 500+ students.",
      linkedin: "#",
    },
    curriculum: [
      {
        title: "Module 1: Python Fundamentals",
        duration: "3 Weeks",
        lessons: [
          "Introduction to Python & Setup",
          "Variables, Data Types & Operators",
          "Control Flow & Loops",
          "Functions & Modules",
          "File Handling",
          "Exception Handling",
        ],
      },
      {
        title: "Module 2: Advanced Python",
        duration: "3 Weeks",
        lessons: [
          "Object-Oriented Programming",
          "Decorators & Generators",
          "Regular Expressions",
          "Database Connectivity",
          "APIs & Web Scraping",
          "Testing & Debugging",
        ],
      },
      {
        title: "Module 3: Django Framework",
        duration: "4 Weeks",
        lessons: [
          "Django Installation & Setup",
          "Models & Database",
          "Views & Templates",
          "Forms & Validation",
          "User Authentication",
          "REST APIs with Django",
        ],
      },
      {
        title: "Module 4: Project Development",
        duration: "6 Weeks",
        lessons: [
          "E-commerce Website",
          "Blog Platform",
          "API Development",
          "Deployment & DevOps",
          "Performance Optimization",
          "Final Capstone Project",
        ],
      },
    ],
    tools: ["Python", "Django", "PostgreSQL", "Git", "Docker", "AWS"],
  },
  fullstack: {
    id: "fullstack",
    title: "Fullstack Development (MERN/MEAN)",
    subtitle: "Build complete web apps with MongoDB, Express, React & Node.js",
    category: "Development",
    duration: "6 Months",
    students: "450+",
    rating: 4.8,
    reviews: 112,
    price: "₹22,500",
    originalPrice: "₹30,000",
    icon: "⚛️",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    level: "Beginner to Advanced",
    language: "Hindi & English",
    certificate: true,
    placement: true,
    description: "Complete MERN stack training covering MongoDB, Express.js, React.js, and Node.js. Build production-ready applications with modern development practices.",
    highlights: [
      "25+ Real-world Projects",
      "100% Placement Assistance",
      "Industry Expert Trainers",
      "GitHub Portfolio Building",
      "Mock Interviews",
      "Soft Skills Training",
    ],
    instructor: {
      name: "Priya Sharma",
      role: "Lead Frontend Developer",
      experience: "10+ Years Experience",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
      bio: "Experienced developer with expertise in React, Node.js, and cloud technologies. Previously worked at Infosys and Wipro.",
      linkedin: "#",
    },
    curriculum: [
      {
        title: "Module 1: Frontend Fundamentals",
        duration: "4 Weeks",
        lessons: [
          "HTML5 & CSS3 Advanced",
          "JavaScript ES6+",
          "React.js Fundamentals",
          "State Management",
          "Hooks & Context API",
          "Responsive Design",
        ],
      },
      {
        title: "Module 2: Backend Development",
        duration: "4 Weeks",
        lessons: [
          "Node.js Fundamentals",
          "Express.js Framework",
          "RESTful APIs",
          "Authentication & JWT",
          "MongoDB & Mongoose",
          "API Security",
        ],
      },
      {
        title: "Module 3: Advanced Topics",
        duration: "4 Weeks",
        lessons: [
          "Redux & State Management",
          "GraphQL Basics",
          "Testing with Jest",
          "CI/CD Pipeline",
          "Docker & Containers",
          "AWS Deployment",
        ],
      },
      {
        title: "Module 4: Capstone Projects",
        duration: "6 Weeks",
        lessons: [
          "Social Media Clone",
          "E-commerce Platform",
          "Real-time Chat App",
          "Portfolio Website",
          "Final Project",
          "Interview Prep",
        ],
      },
    ],
    tools: ["React", "Node.js", "MongoDB", "Express", "Git", "AWS"],
  },
  "digital-marketing": {
    id: "digital-marketing",
    title: "Digital Marketing Advanced",
    subtitle: "Learn SEO, social media marketing, Google Analytics & AdWords",
    category: "Marketing",
    duration: "3 Months",
    students: "600+",
    rating: 4.9,
    reviews: 156,
    price: "₹18,500",
    originalPrice: "₹25,000",
    icon: "📈",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    level: "Beginner to Advanced",
    language: "Hindi & English",
    certificate: true,
    placement: true,
    description: "Comprehensive digital marketing course covering all aspects of online marketing including SEO, SEM, social media, content marketing, and analytics.",
    highlights: [
      "15+ Live Campaigns",
      "Google Certifications",
      "100% Practical Training",
      "Real Client Projects",
      "Freelancing Guidance",
      "Placement Support",
    ],
    instructor: {
      name: "Rajesh Verma",
      role: "Digital Marketing Head",
      experience: "12+ Years Experience",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200",
      bio: "Google certified marketing professional with experience in managing campaigns worth 10+ crores. Expert in SEO, PPC, and social media marketing.",
      linkedin: "#",
    },
    curriculum: [
      {
        title: "Module 1: Digital Marketing Fundamentals",
        duration: "2 Weeks",
        lessons: [
          "Introduction to Digital Marketing",
          "Building Online Presence",
          "Content Strategy",
          "Brand Building",
          "Marketing Funnel",
          "Customer Journey Mapping",
        ],
      },
      {
        title: "Module 2: SEO & SEM",
        duration: "3 Weeks",
        lessons: [
          "On-page SEO",
          "Off-page SEO",
          "Technical SEO",
          "Google Ads Fundamentals",
          "Search Campaign Management",
          "Display Advertising",
        ],
      },
      {
        title: "Module 3: Social Media Marketing",
        duration: "3 Weeks",
        lessons: [
          "Facebook Marketing",
          "Instagram Marketing",
          "LinkedIn Marketing",
          "YouTube Marketing",
          "Influencer Marketing",
          "Social Media Analytics",
        ],
      },
      {
        title: "Module 4: Analytics & Optimization",
        duration: "2 Weeks",
        lessons: [
          "Google Analytics",
          "Conversion Tracking",
          "A/B Testing",
          "Marketing Automation",
          "Email Marketing",
          "Campaign Optimization",
        ],
      },
    ],
    tools: ["Google Ads", "Meta Ads", "SEMrush", "Canva", "Mailchimp", "Analytics"],
  },
  react: {
    id: "react",
    title: "React JS Training",
    subtitle: "Master React fundamentals, hooks, state management & routing",
    category: "Development",
    duration: "3-6 Months",
    students: "380+",
    rating: 4.8,
    reviews: 94,
    price: "₹12,500",
    originalPrice: "₹18,000",
    icon: "⚛️",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    level: "Intermediate",
    language: "Hindi & English",
    certificate: true,
    placement: true,
    description: "Deep dive into React.js with focus on modern practices, hooks, and building production-ready applications.",
    highlights: [
      "20+ React Projects",
      "Redux & Context API",
      "Next.js Introduction",
      "TypeScript with React",
      "Testing & Deployment",
      "Career Guidance",
    ],
    instructor: {
      name: "Sanjay Patel",
      role: "React Developer",
      experience: "6+ Years Experience",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
      bio: "Specialized in React.js development with experience at startups and MNCs. Open source contributor and tech blogger.",
      linkedin: "#",
    },
    curriculum: [
      {
        title: "Module 1: React Fundamentals",
        duration: "3 Weeks",
        lessons: [
          "React Introduction & Setup",
          "JSX & Components",
          "Props & State",
          "Event Handling",
          "Conditional Rendering",
          "Lists & Keys",
        ],
      },
      {
        title: "Module 2: Advanced React",
        duration: "4 Weeks",
        lessons: [
          "React Hooks Deep Dive",
          "Custom Hooks",
          "Context API",
          "React Router",
          "Form Handling",
          "Error Boundaries",
        ],
      },
      {
        title: "Module 3: State Management",
        duration: "3 Weeks",
        lessons: [
          "Redux Fundamentals",
          "Redux Toolkit",
          "React Query",
          "Zustand",
          "Performance Optimization",
          "Memoization",
        ],
      },
      {
        title: "Module 4: Production Ready",
        duration: "2 Weeks",
        lessons: [
          "Testing with Jest",
          "React Testing Library",
          "Build & Deployment",
          "CI/CD Basics",
          "Portfolio Project",
          "Interview Prep",
        ],
      },
    ],
    tools: ["React", "Redux", "TypeScript", "Vite", "Jest", "Vercel"],
  },
  java: {
    id: "java",
    title: "Java Training (Professional)",
    subtitle: "Core & Advanced Java, Oracle, Servlets, JSP, and web development",
    category: "Development",
    duration: "6 Months",
    students: "420+",
    rating: 4.7,
    reviews: 89,
    price: "₹22,500",
    originalPrice: "₹30,000",
    icon: "☕",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
    level: "Beginner to Advanced",
    language: "Hindi & English",
    certificate: true,
    placement: true,
    description: "Complete Java training from basics to advanced concepts including Spring Boot, Hibernate, and microservices architecture.",
    highlights: [
      "Core & Advanced Java",
      "Spring Boot Framework",
      "Hibernate ORM",
      "Microservices",
      "30+ Projects",
      "Industry Placements",
    ],
    instructor: {
      name: "Vikram Singh",
      role: "Java Architect",
      experience: "15+ Years Experience",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200",
      bio: "Java architect with experience at Oracle and IBM. Expert in enterprise Java development and distributed systems.",
      linkedin: "#",
    },
    curriculum: [
      {
        title: "Module 1: Core Java",
        duration: "4 Weeks",
        lessons: [
          "Java Basics & OOPs",
          "Collections Framework",
          "Exception Handling",
          "Multithreading",
          "File I/O",
          "JDBC",
        ],
      },
      {
        title: "Module 2: Advanced Java",
        duration: "4 Weeks",
        lessons: [
          "Servlets",
          "JSP",
          "JPA & Hibernate",
          "RESTful Web Services",
          "Maven & Gradle",
          "Unit Testing",
        ],
      },
      {
        title: "Module 3: Spring Framework",
        duration: "4 Weeks",
        lessons: [
          "Spring Core",
          "Spring Boot",
          "Spring MVC",
          "Spring Security",
          "Spring Data JPA",
          "REST API Development",
        ],
      },
      {
        title: "Module 4: Enterprise Java",
        duration: "4 Weeks",
        lessons: [
          "Microservices Architecture",
          "Docker & Kubernetes",
          "Message Queues",
          "Cloud Deployment",
          "Design Patterns",
          "Capstone Project",
        ],
      },
    ],
    tools: ["Java", "Spring Boot", "Hibernate", "MySQL", "Docker", "AWS"],
  },
  "graphic-design": {
    id: "graphic-design",
    title: "Graphic Design (Expert)",
    subtitle: "Advanced Photoshop, Illustrator, Figma, and portfolio building",
    category: "Design",
    duration: "6 Months",
    students: "300+",
    rating: 4.8,
    reviews: 76,
    price: "₹18,500",
    originalPrice: "₹25,000",
    icon: "🎨",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800",
    level: "Beginner to Advanced",
    language: "Hindi & English",
    certificate: true,
    placement: true,
    description: "Complete graphic design training covering all major design tools and principles. Build a professional portfolio and learn industry workflows.",
    highlights: [
      "Adobe Creative Suite",
      "UI/UX Fundamentals",
      "Brand Identity Design",
      "Portfolio Building",
      "Freelancing Skills",
      "Client Projects",
    ],
    instructor: {
      name: "Neha Gupta",
      role: "Creative Director",
      experience: "9+ Years Experience",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200",
      bio: "Award-winning designer with experience at leading agencies. Specializes in brand identity, UI/UX, and motion graphics.",
      linkedin: "#",
    },
    curriculum: [
      {
        title: "Module 1: Design Fundamentals",
        duration: "3 Weeks",
        lessons: [
          "Design Principles",
          "Color Theory",
          "Typography",
          "Layout & Composition",
          "Visual Hierarchy",
          "Design Thinking",
        ],
      },
      {
        title: "Module 2: Adobe Photoshop",
        duration: "4 Weeks",
        lessons: [
          "Photoshop Basics",
          "Photo Editing",
          "Digital Art",
          "Photo Manipulation",
          "Social Media Graphics",
          "Print Design",
        ],
      },
      {
        title: "Module 3: Adobe Illustrator & Figma",
        duration: "4 Weeks",
        lessons: [
          "Vector Graphics",
          "Logo Design",
          "Icon Design",
          "Figma for UI/UX",
          "Prototyping",
          "Design Systems",
        ],
      },
      {
        title: "Module 4: Portfolio & Career",
        duration: "5 Weeks",
        lessons: [
          "Brand Identity Project",
          "UI/UX Case Study",
          "Portfolio Website",
          "Freelancing Basics",
          "Client Management",
          "Interview Preparation",
        ],
      },
    ],
    tools: ["Photoshop", "Illustrator", "Figma", "InDesign", "After Effects", "Canva"],
  },
};

const CourseDetail = () => {
  const { courseId } = useParams();
  const [showEnrollment, setShowEnrollment] = useState(false);

  const course = coursesData[courseId || ""] || coursesData["python"];

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-12 text-center">
          <h1 className="text-2xl font-bold">Course not found</h1>
          <Link to="/courses" className="text-primary hover:underline mt-4 inline-block">
            View all courses
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 py-12 lg:py-16">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary/20 blur-[100px] animate-morph" />
            <div className="absolute -right-40 -bottom-40 h-80 w-80 rounded-full bg-secondary/20 blur-[100px] animate-morph" style={{ animationDelay: "-4s" }} />
          </div>

          <div className="container relative">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Courses
            </Link>

            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <AnimatedSection animation="slide-left">
                <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
                  {course.category}
                </Badge>
                <h1 className="font-heading text-4xl font-bold text-foreground lg:text-5xl">
                  {course.title}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                  {course.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-primary" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-secondary" />
                    {course.students} Students
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    {course.rating} ({course.reviews} reviews)
                  </span>
                  <span className="flex items-center gap-1">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    {course.level}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-4xl font-bold text-foreground">
                      {course.price}
                    </span>
                    <span className="text-lg text-muted-foreground line-through">
                      {course.originalPrice}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-secondary border-secondary">
                    25% OFF
                  </Badge>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground shadow-glow-primary"
                    onClick={() => setShowEnrollment(true)}
                  >
                    Enroll Now
                  </Button>
                  <Button variant="outline" size="lg" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download Brochure
                  </Button>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="slide-right" delay={200}>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity" />
                  <img
                    src={course.image}
                    alt={course.title}
                    className="relative rounded-3xl shadow-2xl w-full aspect-video object-cover"
                  />
                  <button className="absolute inset-0 flex items-center justify-center group/play">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-glow-primary transition-transform group-hover/play:scale-110">
                      <Play className="h-8 w-8 ml-1" />
                    </div>
                  </button>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="py-12 border-b border-border">
          <div className="container">
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {course.highlights.map((highlight: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Content Tabs */}
        <section className="py-16">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="w-full justify-start border-b rounded-none bg-transparent p-0">
                    <TabsTrigger
                      value="overview"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    >
                      Overview
                    </TabsTrigger>
                    <TabsTrigger
                      value="curriculum"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    >
                      Curriculum
                    </TabsTrigger>
                    <TabsTrigger
                      value="instructor"
                      className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                    >
                      Instructor
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-8">
                    <AnimatedSection>
                      <h2 className="font-heading text-2xl font-bold mb-4">About This Course</h2>
                      <p className="text-muted-foreground leading-relaxed">
                        {course.description}
                      </p>

                      <h3 className="font-heading text-xl font-semibold mt-8 mb-4">
                        Tools & Technologies You'll Learn
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {course.tools.map((tool: string) => (
                          <Badge
                            key={tool}
                            variant="outline"
                            className="px-4 py-2 text-sm"
                          >
                            {tool}
                          </Badge>
                        ))}
                      </div>

                      <h3 className="font-heading text-xl font-semibold mt-8 mb-4">
                        What You'll Get
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {[
                          { icon: Calendar, text: `${course.duration} of Training` },
                          { icon: Award, text: "Industry Certificate" },
                          { icon: Briefcase, text: "Placement Assistance" },
                          { icon: Users, text: "Small Batch Size" },
                        ].map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 p-4 rounded-xl bg-muted/50"
                          >
                            <item.icon className="h-5 w-5 text-primary" />
                            <span>{item.text}</span>
                          </div>
                        ))}
                      </div>
                    </AnimatedSection>
                  </TabsContent>

                  <TabsContent value="curriculum" className="mt-8">
                    <AnimatedSection>
                      <h2 className="font-heading text-2xl font-bold mb-6">Course Curriculum</h2>
                      <Accordion type="single" collapsible className="space-y-4">
                        {course.curriculum.map((module: any, index: number) => (
                          <AccordionItem
                            key={index}
                            value={`module-${index}`}
                            className="border rounded-xl px-6 data-[state=open]:bg-muted/50"
                          >
                            <AccordionTrigger className="hover:no-underline">
                              <div className="flex items-center gap-4 text-left">
                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                                  {index + 1}
                                </span>
                                <div>
                                  <h3 className="font-semibold">{module.title}</h3>
                                  <p className="text-sm text-muted-foreground">
                                    {module.duration} • {module.lessons.length} Lessons
                                  </p>
                                </div>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <ul className="ml-12 mt-2 space-y-2">
                                {module.lessons.map((lesson: string, i: number) => (
                                  <li
                                    key={i}
                                    className="flex items-center gap-2 text-muted-foreground"
                                  >
                                    <Play className="h-3 w-3" />
                                    {lesson}
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AnimatedSection>
                  </TabsContent>

                  <TabsContent value="instructor" className="mt-8">
                    <AnimatedSection>
                      <h2 className="font-heading text-2xl font-bold mb-6">Meet Your Instructor</h2>
                      <div className="flex flex-col sm:flex-row items-start gap-6 p-6 rounded-2xl bg-muted/50">
                        <img
                          src={course.instructor.image}
                          alt={course.instructor.name}
                          className="h-32 w-32 rounded-2xl object-cover"
                        />
                        <div>
                          <h3 className="font-heading text-xl font-semibold">
                            {course.instructor.name}
                          </h3>
                          <p className="text-primary">{course.instructor.role}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {course.instructor.experience}
                          </p>
                          <p className="mt-4 text-muted-foreground">
                            {course.instructor.bio}
                          </p>
                        </div>
                      </div>
                    </AnimatedSection>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <AnimatedSection animation="fade-up" delay={300}>
                  <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-lg">
                    <h3 className="font-heading text-xl font-semibold mb-4">
                      Ready to Start?
                    </h3>
                    <p className="text-muted-foreground text-sm mb-6">
                      Enroll now and kickstart your tech career with industry-expert guidance.
                    </p>

                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Duration</span>
                        <span className="font-medium">{course.duration}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Level</span>
                        <span className="font-medium">{course.level}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Language</span>
                        <span className="font-medium">{course.language}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Certificate</span>
                        <span className="font-medium text-secondary">Yes</span>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-glow-primary"
                      size="lg"
                      onClick={() => setShowEnrollment(true)}
                    >
                      Enroll Now - {course.price}
                    </Button>

                    <p className="text-center text-xs text-muted-foreground mt-4">
                      EMI options available. Contact for details.
                    </p>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </section>

        {/* Enrollment Modal */}
        {showEnrollment && (
          <EnrollmentForm
            courseName={course.title}
            coursePrice={course.price}
            onClose={() => setShowEnrollment(false)}
          />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CourseDetail;