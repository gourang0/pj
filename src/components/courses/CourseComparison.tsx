import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Users, Star, ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  students: string;
  rating: number;
  price: string;
  originalPrice?: string;
  features: string[];
  eligibility: string;
  icon: string;
}

const availableCourses: Course[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    category: "Marketing",
    duration: "3 Months",
    students: "2000+",
    rating: 4.8,
    price: "₹15,000",
    originalPrice: "₹20,000",
    features: ["SEO & SEM", "Social Media Marketing", "Content Strategy", "Google Ads", "Analytics"],
    eligibility: "12th Pass",
    icon: "📈",
  },
  {
    id: "python",
    title: "Python Development",
    category: "Development",
    duration: "4 Months",
    students: "1800+",
    rating: 4.9,
    price: "₹18,000",
    originalPrice: "₹25,000",
    features: ["Core Python", "Django/Flask", "Database", "API Development", "Deployment"],
    eligibility: "Graduate",
    icon: "🐍",
  },
  {
    id: "react",
    title: "React JS Training",
    category: "Development",
    duration: "3 Months",
    students: "1500+",
    rating: 4.7,
    price: "₹16,000",
    originalPrice: "₹22,000",
    features: ["React Fundamentals", "Hooks & State", "Redux", "Next.js", "Testing"],
    eligibility: "Basic HTML/CSS",
    icon: "⚛️",
  },
  {
    id: "fullstack",
    title: "Fullstack Development",
    category: "Development",
    duration: "6 Months",
    students: "1200+",
    rating: 4.9,
    price: "₹35,000",
    originalPrice: "₹45,000",
    features: ["Frontend & Backend", "Database Design", "APIs", "Cloud Deployment", "DevOps Basics"],
    eligibility: "Graduate",
    icon: "💻",
  },
  {
    id: "java",
    title: "Java Training",
    category: "Development",
    duration: "4 Months",
    students: "1600+",
    rating: 4.6,
    price: "₹17,000",
    originalPrice: "₹23,000",
    features: ["Core Java", "Spring Boot", "Hibernate", "Microservices", "Testing"],
    eligibility: "Graduate",
    icon: "☕",
  },
  {
    id: "graphic-design",
    title: "Graphic Designing",
    category: "Design",
    duration: "3 Months",
    students: "900+",
    rating: 4.5,
    price: "₹12,000",
    originalPrice: "₹18,000",
    features: ["Photoshop", "Illustrator", "InDesign", "Logo Design", "Branding"],
    eligibility: "12th Pass",
    icon: "🎨",
  },
];

const CourseComparison = () => {
  const [selectedCourses, setSelectedCourses] = useState<(Course | null)[]>([null, null, null]);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCourseSelect = (index: number, courseId: string) => {
    const course = availableCourses.find(c => c.id === courseId) || null;
    const newSelected = [...selectedCourses];
    newSelected[index] = course;
    setSelectedCourses(newSelected);
  };

  const selectedCount = selectedCourses.filter(Boolean).length;

  return (
    <section className="section-spacing bg-gradient-to-b from-muted/30 to-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
            Compare Courses
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Find Your Perfect <span className="gradient-text-hero">Course</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Compare up to 3 courses side by side to make the best decision for your career
          </p>

          {/* Expand/Collapse Button */}
          <Button
            variant="outline"
            size="lg"
            onClick={() => setIsExpanded(!isExpanded)}
            className="rounded-full gap-2"
          >
            {isExpanded ? "Hide Comparison" : "Compare Courses"}
            <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
          </Button>
        </motion.div>

        {/* Expandable Comparison Section */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-8">
                {/* Dropdowns Row */}
                <div className="grid md:grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto">
                  {[0, 1, 2].map((index) => (
                    <Select
                      key={index}
                      value={selectedCourses[index]?.id || ""}
                      onValueChange={(value) => handleCourseSelect(index, value)}
                    >
                      <SelectTrigger className="w-full rounded-xl bg-card border-border h-14 text-base">
                        <SelectValue placeholder={`Select Course ${index + 1}`} />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border z-50">
                        {availableCourses.map((course) => (
                          <SelectItem 
                            key={course.id} 
                            value={course.id}
                            disabled={selectedCourses.some((c, i) => c?.id === course.id && i !== index)}
                            className="cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{course.icon}</span>
                              <span>{course.title}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ))}
                </div>

                {/* Comparison Cards */}
                {selectedCount > 0 && (
                  <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {selectedCourses.map((course, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: course ? 1 : 0.3, y: 0 }}
                        className={`rounded-2xl border ${course ? "bg-card border-border shadow-elegant" : "bg-muted/50 border-dashed border-border"} p-6 min-h-[400px]`}
                      >
                        {course ? (
                          <>
                            <div className="text-center mb-6">
                              <span className="text-4xl mb-3 block">{course.icon}</span>
                              <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded-full">
                                {course.category}
                              </span>
                              <h3 className="font-serif text-lg font-bold text-foreground mt-3">
                                {course.title}
                              </h3>
                            </div>

                            {/* Price */}
                            <div className="text-center mb-6 pb-4 border-b border-border">
                              <div className="flex items-center justify-center gap-2">
                                <span className="text-2xl font-bold text-primary">{course.price}</span>
                                {course.originalPrice && (
                                  <span className="text-sm text-muted-foreground line-through">
                                    {course.originalPrice}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-3 mb-6 text-sm">
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="w-4 h-4 text-primary" />
                                {course.duration}
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground">
                                <Users className="w-4 h-4 text-primary" />
                                {course.students}
                              </div>
                              <div className="flex items-center gap-2 text-muted-foreground col-span-2">
                                <Star className="w-4 h-4 text-yellow-500" />
                                {course.rating} Rating
                              </div>
                            </div>

                            {/* Features */}
                            <div className="space-y-2 mb-6">
                              <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">Key Topics</h4>
                              <div className="flex flex-wrap gap-1">
                                {course.features.slice(0, 4).map((feature, i) => (
                                  <span key={i} className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
                                    {feature}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Eligibility */}
                            <div className="text-center text-xs text-muted-foreground mb-4">
                              <span className="font-medium">Eligibility:</span> {course.eligibility}
                            </div>

                            {/* CTA */}
                            <Button asChild className="w-full" size="sm">
                              <Link to="/contact">
                                Enroll Now <ArrowRight className="w-4 h-4 ml-2" />
                              </Link>
                            </Button>
                          </>
                        ) : (
                          <div className="h-full flex items-center justify-center text-muted-foreground text-center">
                            <p>Select a course from dropdown above</p>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Empty State */}
                {selectedCount === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>Select courses from the dropdowns above to compare them</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CourseComparison;
