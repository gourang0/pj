import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "All Courses", href: "/courses" },
  { name: "Gallery", href: "/gallery" },
  { name: "Placement", href: "/placement" },
  { name: "Contact", href: "/contact" },
];

const courses = [
  { name: "Digital Marketing", href: "/courses/digital-marketing" },
  { name: "Web Development", href: "/courses/python" },
  { name: "Fullstack Development", href: "/courses/fullstack" },
  { name: "React JS Training", href: "/courses/react" },
  { name: "Graphic Designing", href: "/courses/graphic-design" },
  { name: "Java Training", href: "/courses/java" },
];

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary via-primary to-secondary/80">
        <div className="container py-16 md:py-20">
          <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground">
                Ready to Start Your Tech Journey?
              </h2>
              <p className="mt-3 text-lg text-primary-foreground/80">
                Join 4100+ students who have transformed their careers with us.
              </p>
            </div>
            <Button variant="shimmer" size="xl" className="rounded-full" asChild>
              <Link to="/contact" className="flex items-center gap-2">
                Enroll Now <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                <span className="font-heading text-2xl font-bold text-primary-foreground">P</span>
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold">Projection</h3>
                <p className="text-sm text-background/60">Education Network</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-background/70">
              Founded in 2014, Projection Education Network provides top-quality IT education and job assistance to help students become industry-ready professionals.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-background/10 text-background/70 transition-colors hover:bg-secondary hover:text-secondary-foreground"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold">Quick Links</h4>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-secondary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h4 className="font-heading text-lg font-semibold">Popular Courses</h4>
            <ul className="mt-4 space-y-3">
              {courses.map((course) => (
                <li key={course.name}>
                  <Link
                    to={course.href}
                    className="text-sm text-background/70 transition-colors hover:text-secondary"
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold">Contact Us</h4>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                <span className="text-sm text-background/70">
                  05, Shayam Plaza, Patwardhan Marg, (behind Grace Church), Dewas, MP - 455001
                </span>
              </li>
              <li>
                <a href="tel:+918878608090" className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-secondary">
                  <Phone className="h-5 w-5 shrink-0 text-secondary" />
                  +91 8878608090
                </a>
              </li>
              <li>
                <a href="mailto:hr@projectiononline.com" className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-secondary">
                  <Mail className="h-5 w-5 shrink-0 text-secondary" />
                  hr@projectiononline.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container flex flex-col items-center justify-between gap-4 py-6 text-sm text-background/60 md:flex-row">
          <p>© {new Date().getFullYear()} Projection Education Network. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-secondary">Privacy Policy</Link>
            <Link to="/terms" className="transition-colors hover:text-secondary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
