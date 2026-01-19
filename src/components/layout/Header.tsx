import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Courses", href: "/courses" },
  { name: "Gallery", href: "/gallery" },
  { name: "Placement", href: "/placement" },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (href !== location.pathname) {
      navigate(href);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Floating Island Navbar */}
      <nav
        className={cn(
          "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500",
          "px-3 py-2 rounded-full",
          "backdrop-blur-xl border border-border/30",
          "bg-card/70 shadow-floating",
          isScrolled && "top-4 bg-card/90 shadow-lg"
        )}
      >
        <div className="flex items-center gap-2">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center px-3"
            onClick={(e) => handleNavClick(e, "/")}
          >
            <img 
              src={logo} 
              alt="Projection" 
              className="h-8 w-auto"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
                  location.pathname === link.href 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block pl-2">
            <Button 
              size="sm" 
              className="rounded-full btn-shimmer bg-secondary text-secondary-foreground hover:bg-secondary/90"
              asChild
            >
              <Link to="/contact">Register</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted/50"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background/95 backdrop-blur-lg md:hidden transition-all duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 pt-20">
          {navLinks.map((link, index) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={cn(
                "text-2xl font-serif font-medium transition-all duration-300",
                "opacity-0 translate-y-4",
                isOpen && "opacity-100 translate-y-0",
                location.pathname === link.href 
                  ? "text-secondary" 
                  : "text-foreground hover:text-secondary"
              )}
              style={{ transitionDelay: isOpen ? `${index * 50}ms` : '0ms' }}
            >
              {link.name}
            </Link>
          ))}
          <Button 
            size="lg" 
            className="mt-4 rounded-full btn-shimmer bg-secondary text-secondary-foreground hover:bg-secondary/90"
            asChild
          >
            <Link to="/contact" onClick={(e) => handleNavClick(e, "/contact")}>
              Register Now
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
};

export default Header;