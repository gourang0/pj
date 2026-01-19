import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Award, Building2, TrendingUp } from "lucide-react";

interface Placement {
  name: string;
  company: string;
  role: string;
  package: string;
  course: string;
  year: string;
  image: string;
}

const topPlacements: Placement[] = [
  {
    name: "Priya Sharma",
    company: "Google",
    role: "Software Engineer",
    package: "₹24 LPA",
    course: "Fullstack Development",
    year: "2024",
    image: "PS",
  },
  {
    name: "Rahul Verma",
    company: "Amazon",
    role: "SDE-1",
    package: "₹18 LPA",
    course: "Python Development",
    year: "2024",
    image: "RV",
  },
  {
    name: "Ananya Patel",
    company: "Microsoft",
    role: "Frontend Developer",
    package: "₹22 LPA",
    course: "React JS Training",
    year: "2024",
    image: "AP",
  },
  {
    name: "Vikram Singh",
    company: "Flipkart",
    role: "Product Analyst",
    package: "₹16 LPA",
    course: "Digital Marketing",
    year: "2023",
    image: "VS",
  },
  {
    name: "Sneha Joshi",
    company: "Infosys",
    role: "Java Developer",
    package: "₹12 LPA",
    course: "Java Training",
    year: "2024",
    image: "SJ",
  },
  {
    name: "Aditya Kumar",
    company: "Google",
    role: "Senior Developer",
    package: "₹26 LPA",
    course: "Advanced Web Development",
    year: "2025",
    image: "AK",
  },
  {
    name: "Priya Singh",
    company: "Meta",
    role: "Product Engineer",
    package: "₹25 LPA",
    course: "Full Stack Development",
    year: "2025",
    image: "PS2",
  },
  {
    name: "Rohit Patel",
    company: "Apple",
    role: "iOS Developer",
    package: "₹23 LPA",
    course: "Mobile Development",
    year: "2025",
    image: "RP",
  },
];

const TopPlacements = () => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 1) % topPlacements.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="section-spacing bg-gradient-to-b from-background to-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
            <Award className="w-4 h-4" />
            Top Placements of 2024 & 2025
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our <span className="gradient-text-hero">Star Achievers</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Meet our top performers who landed their dream jobs at leading tech companies
          </p>
        </motion.div>

        {/* Rotating Cards Container */}
        <div className="relative mb-16">
          {/* Background rotating glow */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 blur-2xl -z-10"
          />

          {/* Main rotating showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl p-8 md:p-12 shadow-elegant border border-border mx-auto max-w-3xl"
          >
            <motion.div
              key={rotation}
              initial={{ opacity: 0, rotateX: 90, y: 20 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: -90, y: -20 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              {/* Avatar */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="relative flex-shrink-0"
              >
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-4xl md:text-5xl font-bold text-primary-foreground shadow-glow">
                  {topPlacements[rotation].image}
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-transparent border-t-secondary border-r-primary"
                />
              </motion.div>

              {/* Details */}
              <div className="flex-1 text-center md:text-left">
                <motion.h3
                  key={`name-${rotation}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2"
                >
                  {topPlacements[rotation].name}
                </motion.h3>

                <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-4">
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                  >
                    <Building2 className="w-4 h-4" />
                    {topPlacements[rotation].company}
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 }}
                    className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {topPlacements[rotation].role}
                  </motion.span>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-3 gap-4 md:gap-6 text-sm text-muted-foreground mb-6"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-1">Package</p>
                    <p className="text-lg font-bold text-secondary flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {topPlacements[rotation].package}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-1">Course</p>
                    <p className="text-foreground font-medium">
                      {topPlacements[rotation].course}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider mb-1">Year</p>
                    <p className="text-foreground font-medium">
                      {topPlacements[rotation].year}
                    </p>
                  </div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-muted-foreground italic"
                >
                  "The training at Projection transformed my career. The practical approach and placement support were exceptional!"
                </motion.p>
              </div>
            </motion.div>
          </motion.div>

          {/* Navigation Dots */}
          <motion.div
            className="flex justify-center gap-2 mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            {topPlacements.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setRotation(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === rotation ? "bg-secondary w-8" : "bg-border hover:bg-secondary/50 w-3"
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </motion.div>
        </div>


      </div>
    </section>
  );
};

export default TopPlacements;
