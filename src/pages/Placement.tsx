import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Building2, Award, ArrowRight, FileText, UserCheck, MessageSquare, Presentation, Calendar, Target } from "lucide-react";
import { Link } from "react-router-dom";
import TopPlacements from "@/components/placement/TopPlacements";

const placementStats = [
  { icon: Users, value: "1283+", label: "Students Enrolled", color: "text-primary" },
  { icon: Briefcase, value: "835+", label: "Successful Placements", color: "text-secondary" },
  { icon: Building2, value: "300+", label: "Partner Companies", color: "text-accent" },
  { icon: Award, value: "95%", label: "Placement Rate", color: "text-primary" },
];

const services = [
  {
    icon: FileText,
    title: "Resume Building",
    description: "Professional resume writing workshops to showcase your skills effectively.",
    gradient: "from-primary/20 to-primary/5",
  },
  {
    icon: UserCheck,
    title: "Mock Interviews",
    description: "Practice interviews with industry experts to build confidence.",
    gradient: "from-secondary/20 to-secondary/5",
  },
  {
    icon: MessageSquare,
    title: "Soft Skills Training",
    description: "Communication, presentation, and interpersonal skills development.",
    gradient: "from-accent/20 to-accent/5",
  },
  {
    icon: Presentation,
    title: "Group Discussions",
    description: "Regular GD sessions to improve analytical and communication abilities.",
    gradient: "from-primary/20 to-primary/5",
  },
  {
    icon: Calendar,
    title: "Tech Seminars",
    description: "Industry expert talks on latest technologies and career guidance.",
    gradient: "from-secondary/20 to-secondary/5",
  },
  {
    icon: Target,
    title: "Job Assistance",
    description: "Dedicated placement cell connecting you with top companies.",
    gradient: "from-accent/20 to-accent/5",
  },
];

const jobCategories = ["All Categories", "HR", "Engineering", "Sales", "Software", "Service", "Banking & Finance"];

const partnerCompanies = [
  "TCS", "Infosys", "Wipro", "Tech Mahindra", "HCL", "Cognizant", 
  "Accenture", "Capgemini", "IBM", "Deloitte", "Amazon", "Flipkart"
];

const Placement = () => {
  const [activeCategory, setActiveCategory] = useState("All Categories");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 mesh-gradient opacity-50" />
          <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
          
          <div className="container relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-secondary/20 text-secondary border-secondary/30 px-4 py-1.5">
                100% Placement Support
              </Badge>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl xl:text-7xl">
                Launch Your <span className="gradient-text-hero">Career</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                Our dedicated placement cell helps you land your dream job with 300+ industry partners
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button size="lg" className="btn-shimmer rounded-full px-8" asChild>
                  <Link to="/contact" className="flex items-center gap-2">
                    Register Now <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
                  <Link to="/courses">View Courses</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 -mt-10">
          <div className="container">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {placementStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl bg-card p-6 text-center shadow-elegant border border-border hover:shadow-card-hover transition-all duration-300"
                >
                  <stat.icon className={`mx-auto h-10 w-10 ${stat.color}`} />
                  <p className="mt-4 font-serif text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Placements - Rotating Section */}
        <TopPlacements />

        {/* Services */}
        <section className="section-spacing bg-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                How We Help
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                Placement <span className="gradient-text-hero">Services</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Comprehensive support to help you succeed in your job search
              </p>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`group rounded-3xl bg-gradient-to-br ${service.gradient} p-8 border border-border hover:shadow-elegant transition-all duration-300`}
                >
                  <div className="w-14 h-14 rounded-2xl bg-card flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <service.icon className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-3 text-muted-foreground">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Partner Companies */}
        <section className="section-spacing">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
                Our Network
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                Hiring <span className="gradient-text-hero">Partners</span>
              </h2>
            </motion.div>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {partnerCompanies.map((company, index) => (
                <motion.div
                  key={company}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="h-20 rounded-xl bg-card border border-border flex items-center justify-center font-medium text-muted-foreground hover:text-foreground hover:border-secondary transition-all duration-300"
                >
                  {company}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Job Categories */}
        <section className="section-spacing bg-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Explore Opportunities
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                Job <span className="gradient-text-hero">Categories</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Explore opportunities across various industries
              </p>
            </motion.div>
            <div className="flex flex-wrap justify-center gap-4">
              {jobCategories.map((category, index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Button
                    variant={activeCategory === category ? "default" : "outline"}
                    size="lg"
                    onClick={() => setActiveCategory(category)}
                    className="rounded-full"
                  >
                    {category}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-spacing bg-gradient-to-br from-primary via-primary/90 to-secondary">
          <div className="container text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
                Ready to Get Placed?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
                Register now and let us help you find your dream job
              </p>
              <Button size="lg" className="mt-8 bg-background text-foreground hover:bg-background/90 rounded-full px-10" asChild>
                <Link to="/contact" className="flex items-center gap-2">
                  Register for Placement <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Placement;
