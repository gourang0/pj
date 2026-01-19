import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Users, Award, Building2, Target, Lightbulb, Heart, GraduationCap, Briefcase } from "lucide-react";

const team = [
  {
    name: "Nagendra Singh Panwar",
    role: "Director",
    description: "Founder and visionary leader with 15+ years in IT education.",
    avatar: "NP",
  },
  {
    name: "Akshara Dubey",
    role: "Manager",
    description: "Operations head ensuring smooth learning experience for all students.",
    avatar: "AD",
  },
  {
    name: "Rajesh Kumar",
    role: "Senior Trainer - Web Development",
    description: "Expert in Python, Django, and modern web technologies.",
    avatar: "RK",
  },
  {
    name: "Priyanka Joshi",
    role: "Senior Trainer - Digital Marketing",
    description: "Google certified with expertise in SEO and social media marketing.",
    avatar: "PJ",
  },
];

const values = [
  {
    icon: Target,
    title: "Industry-Ready Training",
    description: "Our curriculum is designed in collaboration with industry experts to ensure students are job-ready from day one.",
    gradient: "from-primary/20 to-primary/5",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "We constantly update our courses to include the latest technologies and industry best practices.",
    gradient: "from-secondary/20 to-secondary/5",
  },
  {
    icon: Heart,
    title: "Student Success",
    description: "Every student's career growth is our priority. We provide personalized mentorship and placement support.",
    gradient: "from-accent/20 to-accent/5",
  },
];

const milestones = [
  { year: "2014", event: "Founded Projection Education Network" },
  { year: "2016", event: "Crossed 500+ successful placements" },
  { year: "2018", event: "Launched Digital Marketing programs" },
  { year: "2020", event: "Expanded to online training platform" },
  { year: "2022", event: "Partnered with 300+ companies" },
  { year: "2024", event: "4100+ students trained milestone" },
];

const About = () => {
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
              <Badge className="mb-6 bg-secondary/20 text-secondary border-secondary/30 px-4 py-1.5">
                Since 2014
              </Badge>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl xl:text-7xl">
                About <span className="gradient-text-hero">Projection</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                Transforming lives through quality tech education and industry-ready training programs.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission */}
        <section className="section-spacing">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Our Purpose
                </span>
                <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                  Empowering the Next Generation of
                  <span className="gradient-text-hero"> Tech Leaders</span>
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  Projection Education Network was founded in 2014 with a singular mission: to provide the best quality computer education that transforms students into industry-ready professionals.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  We believe that quality education should be accessible to everyone. Our comprehensive training programs cover web development, digital marketing, graphic design, software development, and more – all taught by industry experts with real-world experience.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Through events like Techno Minds workshops, placement drives, job fairs, and technical seminars, we prepare our students not just with technical skills but also with the confidence to succeed in their careers.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid gap-6 sm:grid-cols-2"
              >
                {[
                  { icon: Users, value: "4100+", label: "Students Trained", color: "text-primary" },
                  { icon: Award, value: "835+", label: "Successful Placements", color: "text-secondary" },
                  { icon: Building2, value: "300+", label: "Industry Partners", color: "text-accent" },
                  { icon: GraduationCap, value: "10+", label: "Years of Excellence", color: "text-primary" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group rounded-2xl bg-card p-6 shadow-elegant border border-border hover:shadow-card-hover transition-all duration-300"
                  >
                    <stat.icon className={`h-10 w-10 ${stat.color}`} />
                    <p className="mt-4 font-serif text-3xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-spacing bg-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
                Our Journey
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                A Decade of <span className="gradient-text-hero">Excellence</span>
              </h2>
            </motion.div>

            <div className="relative max-w-3xl mx-auto">
              {/* Timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />
              
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  }`}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                    <div className="bg-card rounded-xl p-4 shadow-elegant border border-border">
                      <span className="text-secondary font-bold text-lg">{milestone.year}</span>
                      <p className="text-muted-foreground text-sm mt-1">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-background" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-spacing">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                What We Stand For
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                Our Core <span className="gradient-text-hero">Values</span>
              </h2>
            </motion.div>
            <div className="grid gap-8 md:grid-cols-3">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`group rounded-3xl bg-gradient-to-br ${value.gradient} p-8 border border-border hover:shadow-elegant transition-all duration-300`}
                >
                  <div className="w-14 h-14 rounded-2xl bg-card flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <value.icon className="h-7 w-7 text-secondary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section-spacing bg-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
                The People Behind Your Success
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
                Meet Our <span className="gradient-text-hero">Team</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Our experienced trainers and staff are dedicated to your success.
              </p>
            </motion.div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group rounded-3xl bg-card p-8 text-center shadow-elegant border border-border hover:-translate-y-2 hover:shadow-card-hover transition-all duration-300"
                >
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-2xl font-bold text-primary-foreground group-hover:scale-110 transition-transform">
                    {member.avatar}
                  </div>
                  <h3 className="mt-6 font-serif text-lg font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-secondary">{member.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{member.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
