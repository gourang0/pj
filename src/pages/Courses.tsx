import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, Star, ArrowRight, Search, BookOpen, Award, CheckCircle, ChevronDown, GraduationCap } from "lucide-react";
import { useState } from "react";
import FAQ from "@/components/ui/FAQ";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const allCourses = [
  {
    id: 1,
    title: "Web Development (Python & Django)",
    category: "Development",
    duration: "6 Months",
    students: "500+",
    rating: 4.9,
    price: "₹22,500",
    popular: true,
    icon: "🐍",
    description: "Master Python, Django, and modern web technologies with live projects. Learn HTML5, CSS3, Bootstrap, JavaScript, NumPy, Pandas, and more.",
    href: "/courses/python",
    eligibility: "BE/BCA/MCA/MSc/BSc/B.Com",
    projects: "31 minor + 2 major projects",
    topics: ["Python Core", "Django Framework", "REST APIs", "Database Design", "Deployment"],
    highlights: ["Industry projects", "24/7 Support", "Job assistance"],
  },
  {
    id: 2,
    title: "Web Development (PHP)",
    category: "Development",
    duration: "6 Months",
    students: "400+",
    rating: 4.8,
    price: "₹22,500",
    popular: false,
    icon: "🐘",
    description: "Learn PHP, MySQL, WordPress, CodeIgniter, and AngularJS. Build dynamic web applications with hands-on projects.",
    href: "/courses/php",
    eligibility: "BE/BCA/MCA/MSc/BSc",
    projects: "2 minor + 2 major projects",
    topics: ["PHP Core", "MySQL", "WordPress", "CodeIgniter", "AngularJS"],
    highlights: ["CMS Development", "E-commerce", "Live projects"],
  },
  {
    id: 3,
    title: "Fullstack Development (MERN/MEAN)",
    category: "Development",
    duration: "6 Months",
    students: "450+",
    rating: 4.8,
    price: "₹22,500",
    popular: true,
    icon: "⚛️",
    description: "Build complete web apps with MongoDB, Express, React & Node.js. Master the full JavaScript ecosystem.",
    href: "/courses/fullstack",
    eligibility: "BE/BCA/MCA",
    projects: "2 minor + 2 major projects",
    topics: ["React/Angular", "Node.js", "MongoDB", "Express", "TypeScript"],
    highlights: ["Modern stack", "Industry standard", "Portfolio projects"],
  },
  {
    id: 4,
    title: "Digital Marketing Advanced",
    category: "Marketing",
    duration: "3 Months",
    students: "600+",
    rating: 4.9,
    price: "₹18,500",
    popular: true,
    icon: "📈",
    description: "Learn SEO, social media marketing, Google Analytics, AdWords, email marketing, and affiliate marketing.",
    href: "/courses/digital-marketing",
    eligibility: "Open to all",
    projects: "Live campaign projects",
    topics: ["SEO/SEM", "Social Media", "Google Ads", "Analytics", "Email Marketing"],
    highlights: ["Google certified", "Live campaigns", "Freelance ready"],
  },
  {
    id: 5,
    title: "React JS Training",
    category: "Development",
    duration: "3-6 Months",
    students: "380+",
    rating: 4.8,
    price: "₹12,500",
    popular: false,
    icon: "⚛️",
    description: "Master React fundamentals, hooks, state management, routing, and build modern single-page applications.",
    href: "/courses/react",
    eligibility: "Basic JavaScript knowledge",
    projects: "Responsive app projects",
    topics: ["React Hooks", "Redux", "Next.js", "Testing", "Deployment"],
    highlights: ["Component-based", "Industry demand", "Modern UI"],
  },
  {
    id: 6,
    title: "Java Training (Professional)",
    category: "Development",
    duration: "6 Months",
    students: "420+",
    rating: 4.7,
    price: "₹22,500",
    popular: false,
    icon: "☕",
    description: "Core & Advanced Java, Oracle, Servlets, JSP, AJAX/JSON, and web development with live projects.",
    href: "/courses/java",
    eligibility: "BE/BCA/MCA",
    projects: "Java + Oracle projects",
    topics: ["Core Java", "Spring Boot", "Hibernate", "Microservices", "JDBC"],
    highlights: ["Enterprise ready", "Spring ecosystem", "Backend focus"],
  },
  {
    id: 7,
    title: "Node JS Training",
    category: "Development",
    duration: "3-6 Months",
    students: "280+",
    rating: 4.7,
    price: "₹11,500",
    popular: false,
    icon: "🟢",
    description: "Learn Node.js, Express, NPM, file systems, event handling, and database connectivity.",
    href: "/courses/nodejs",
    eligibility: "Basic JavaScript knowledge",
    projects: "1 minor + 1 major project",
    topics: ["Node Core", "Express.js", "MongoDB", "REST APIs", "Authentication"],
    highlights: ["Backend mastery", "API development", "Real-time apps"],
  },
  {
    id: 8,
    title: "Web Designing (Professional)",
    category: "Design",
    duration: "6 Months",
    students: "350+",
    rating: 4.8,
    price: "₹18,500",
    popular: false,
    icon: "🎨",
    description: "HTML5, CSS3, Bootstrap 4, Adobe Photoshop, UI/UX design, and Illustrator.",
    href: "/courses/web-design",
    eligibility: "10th grade onwards",
    projects: "PSD template design",
    topics: ["HTML5/CSS3", "Bootstrap", "Figma", "Photoshop", "UI/UX"],
    highlights: ["Creative focus", "Portfolio ready", "Freelance skills"],
  },
  {
    id: 9,
    title: "Graphic Design (Expert)",
    category: "Design",
    duration: "6 Months",
    students: "300+",
    rating: 4.8,
    price: "₹18,500",
    popular: false,
    icon: "🖌️",
    description: "Advanced Photoshop, CorelDRAW, Illustrator, Figma, and portfolio building.",
    href: "/courses/graphic-design",
    eligibility: "Open to all",
    projects: "Logo & portfolio design",
    topics: ["Photoshop", "Illustrator", "CorelDRAW", "Figma", "Branding"],
    highlights: ["Design thinking", "Brand identity", "Print & digital"],
  },
  {
    id: 10,
    title: "Campus Placement Training",
    category: "Soft Skills",
    duration: "2 Months",
    students: "700+",
    rating: 4.9,
    price: "₹8,500",
    popular: true,
    icon: "💼",
    description: "Personality development, communication skills, GD, mock interviews, resume building, and presentation skills.",
    href: "/courses/placement-training",
    eligibility: "Open to all",
    projects: "Mock interviews & GDs",
    topics: ["Communication", "Aptitude", "Resume", "Interview", "GD Skills"],
    highlights: ["Interview ready", "Confidence building", "Placement focus"],
  },
  {
    id: 11,
    title: "Tech Beginner Course",
    category: "Beginner",
    duration: "2 Months",
    students: "500+",
    rating: 4.6,
    price: "₹7,500",
    popular: false,
    icon: "💻",
    description: "Basic computing, MS Office, C programming, C++, JavaScript, HTML5, and CSS fundamentals.",
    href: "/courses/tech-beginner",
    eligibility: "Open to all",
    projects: "HTML/CSS & C++ projects",
    topics: ["MS Office", "C/C++", "HTML/CSS", "Basic JS", "Computer Basics"],
    highlights: ["Foundation course", "No prerequisites", "Step by step"],
  },
  {
    id: 12,
    title: "Tally Prime (GST)",
    category: "Accounting",
    duration: "3 Months",
    students: "400+",
    rating: 4.7,
    price: "₹12,000",
    popular: false,
    icon: "📊",
    description: "Complete Tally Prime with GST, inventory management, and financial accounting.",
    href: "/courses/tally",
    eligibility: "10th grade onwards",
    projects: "Live accounting projects",
    topics: ["Tally Prime", "GST", "Inventory", "Payroll", "Financial Reports"],
    highlights: ["Industry software", "GST compliance", "Job ready"],
  },
];

const categories = ["All", "Development", "Marketing", "Design", "Soft Skills", "Beginner", "Accounting"];

interface Course {
  id: number;
  title: string;
  category: string;
  duration: string;
  students: string;
  rating: number;
  price: string;
  popular: boolean;
  icon: string;
  description: string;
  href: string;
  eligibility: string;
  projects: string;
  topics: string[];
  highlights: string[];
}

const Courses = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCourse, setExpandedCourse] = useState<number | null>(null);
  const [compareCourses, setCompareCourses] = useState<Course[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const filteredCourses = allCourses.filter((course) => {
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleCompare = (course: Course) => {
    if (compareCourses.find(c => c.id === course.id)) {
      setCompareCourses(compareCourses.filter(c => c.id !== course.id));
    } else if (compareCourses.length < 3) {
      setCompareCourses([...compareCourses, course]);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 mesh-gradient opacity-50" />
          <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-3xl" />
          
          <div className="container relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-6">
                <GraduationCap className="w-4 h-4" />
                Industry-Ready Programs
              </span>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl xl:text-7xl">
                Our <span className="gradient-text-hero">Courses</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                Industry-aligned training programs designed to launch your tech career
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-20 z-30 border-b border-border bg-background/80 backdrop-blur-xl py-6">
          <div className="container">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              {/* Search */}
              <div className="relative w-full max-w-md">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-input bg-card py-3 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Category filters */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Compare Bar */}
        {compareCourses.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-card rounded-2xl shadow-elegant border border-border p-4 flex items-center gap-4"
          >
            <span className="text-sm text-muted-foreground">
              {compareCourses.length}/3 selected
            </span>
            <div className="flex gap-2">
              {compareCourses.map(c => (
                <span key={c.id} className="text-2xl">{c.icon}</span>
              ))}
            </div>
            <Button
              size="sm"
              onClick={() => setShowCompare(true)}
              disabled={compareCourses.length < 2}
            >
              Compare
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setCompareCourses([])}
            >
              Clear
            </Button>
          </motion.div>
        )}

        {/* Courses Grid */}
        <section className="section-spacing">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <p className="text-muted-foreground">
                Showing {filteredCourses.length} courses
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-2 hover:shadow-elegant"
                >
                  {course.popular && (
                    <div className="absolute right-4 top-4 z-10">
                      <Badge className="bg-secondary text-secondary-foreground">Popular</Badge>
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="text-4xl">{course.icon}</span>
                      <Badge variant="outline" className="text-xs">{course.category}</Badge>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                      {course.description}
                    </p>

                    <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {course.students}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-secondary text-secondary" />
                        {course.rating}
                      </span>
                    </div>

                    {/* Expandable Details */}
                    <button
                      onClick={() => setExpandedCourse(expandedCourse === course.id ? null : course.id)}
                      className="w-full mt-4 flex items-center justify-between py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      View Details
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedCourse === course.id ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {expandedCourse === course.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 border-t border-border space-y-4">
                            <div>
                              <p className="text-xs font-medium text-foreground mb-2">Key Topics:</p>
                              <div className="flex flex-wrap gap-1.5">
                                {course.topics.map((topic) => (
                                  <span key={topic} className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
                                    {topic}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <p className="text-sm"><span className="font-medium">Eligibility:</span> {course.eligibility}</p>
                              <p className="text-sm"><span className="font-medium">Projects:</span> {course.projects}</p>
                            </div>
                            <div className="space-y-1">
                              {course.highlights.map((h) => (
                                <div key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <CheckCircle className="w-4 h-4 text-secondary" />
                                  {h}
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="font-serif text-xl font-bold text-foreground">
                        {course.price}
                      </span>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleCompare(course)}
                          className={compareCourses.find(c => c.id === course.id) ? 'border-secondary text-secondary' : ''}
                        >
                          {compareCourses.find(c => c.id === course.id) ? 'Added' : 'Compare'}
                        </Button>
                        <Button size="sm" asChild>
                          <Link to="/contact" className="flex items-center gap-1">
                            Enroll <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-lg text-muted-foreground">No courses found matching your criteria.</p>
                <Button variant="outline" className="mt-4" onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Course Comparison with Dropdown */}
        <section className="section-spacing bg-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
                Make the Right Choice
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Compare <span className="gradient-text-hero">Courses</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Select courses from the dropdowns below to compare them side by side
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[0, 1, 2].map((index) => (
                <div key={index} className="space-y-4">
                  <Select
                    value={compareCourses[index]?.id.toString() || ""}
                    onValueChange={(value) => {
                      const course = allCourses.find(c => c.id.toString() === value);
                      if (course) {
                        const newCompare = [...compareCourses];
                        newCompare[index] = course;
                        setCompareCourses(newCompare.filter(Boolean));
                      }
                    }}
                  >
                    <SelectTrigger className="w-full rounded-xl bg-card border-border h-12">
                      <SelectValue placeholder={`Select Course ${index + 1}`} />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {allCourses.map((course) => (
                        <SelectItem 
                          key={course.id} 
                          value={course.id.toString()}
                          disabled={compareCourses.some(c => c?.id === course.id && compareCourses[index]?.id !== course.id)}
                        >
                          <div className="flex items-center gap-2">
                            <span>{course.icon}</span>
                            <span>{course.title}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {compareCourses[index] && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-card rounded-2xl p-6 border border-border shadow-elegant"
                    >
                      <div className="text-center mb-4">
                        <span className="text-4xl">{compareCourses[index].icon}</span>
                        <h3 className="font-serif text-lg font-bold text-foreground mt-2">
                          {compareCourses[index].title}
                        </h3>
                        <span className="text-2xl font-bold text-primary mt-2 block">
                          {compareCourses[index].price}
                        </span>
                      </div>
                      
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between py-2 border-b border-border">
                          <span className="text-muted-foreground">Duration</span>
                          <span className="font-medium">{compareCourses[index].duration}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-border">
                          <span className="text-muted-foreground">Students</span>
                          <span className="font-medium">{compareCourses[index].students}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-border">
                          <span className="text-muted-foreground">Rating</span>
                          <span className="font-medium flex items-center gap-1">
                            <Star className="w-4 h-4 fill-secondary text-secondary" />
                            {compareCourses[index].rating}
                          </span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-border">
                          <span className="text-muted-foreground">Eligibility</span>
                          <span className="font-medium text-right text-xs">{compareCourses[index].eligibility}</span>
                        </div>
                        <div className="pt-2">
                          <p className="text-muted-foreground mb-2">Key Topics:</p>
                          <div className="flex flex-wrap gap-1">
                            {compareCourses[index].topics.slice(0, 3).map((topic) => (
                              <span key={topic} className="text-xs bg-muted px-2 py-1 rounded-full">
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <Button className="w-full mt-4" asChild>
                        <Link to="/contact">Enroll Now</Link>
                      </Button>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default Courses;
