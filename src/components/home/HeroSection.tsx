import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl" />

      {/* Main Content */}
      <div className="container relative z-10 min-h-screen flex items-center py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center w-full">
          
          {/* Left Side - Video Container (Responsive Frame) */}
          <div className="relative order-2 lg:order-1 animate-fade-in w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-md mx-auto lg:mx-0 lg:ml-auto lg:mr-0" style={{ animationDelay: "0.2s" }}>
            {/* Outer Frame Border */}
            <div className="relative rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] lg:rounded-[2.5rem] overflow-hidden shadow-xl sm:shadow-2xl border-4 sm:border-5 md:border-7 border-slate-800 bg-slate-900">
              {/* Inner Frame with glow */}
              <div className="relative rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden video-glow bg-gradient-to-br from-primary/5 to-secondary/10 p-0.5 sm:p-0.5">
                {/* Video Container - Fake Frame Placeholder */}
                <div className="aspect-[3/4] relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-lg sm:rounded-xl md:rounded-xl overflow-hidden flex flex-col items-center justify-center">
                  
                  {/* Grid Pattern Background */}
                  <div className="absolute inset-0 opacity-5">
                    <svg className="w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="none">
                      <defs>
                        <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
                        </pattern>
                      </defs>
                      <rect width="400" height="500" fill="url(#grid-pattern)" />
                    </svg>
                  </div>

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-primary/30 pointer-events-none" />

                  {/* Center Play Button */}
                  <div className="relative z-10 mb-4 sm:mb-5 md:mb-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-secondary via-primary to-secondary flex items-center justify-center shadow-lg sm:shadow-xl md:shadow-2xl animate-pulse hover:animate-none hover:shadow-primary/50 hover:shadow-2xl transition-all duration-300 cursor-pointer hover:scale-105">
                      <Play className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white ml-0.5 sm:ml-1" fill="white" />
                    </div>
                  </div>

                  {/* Video Info Text */}
                  <div className="relative z-10 text-center px-4 sm:px-5">
                    <h3 className="text-white/95 font-bold font-serif text-lg sm:text-xl md:text-2xl mb-1.5 sm:mb-2">Director's Welcome</h3>
                    <p className="text-white/60 text-xs sm:text-sm md:text-base font-medium mb-3 sm:mb-4">Rajesh Kumar, Founder</p>
                    
                    {/* Loading indicator */}
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-secondary animate-bounce" style={{ animationDelay: '0s' }} />
                      <div className="w-2 h-2 rounded-full bg-secondary animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <div className="w-2 h-2 rounded-full bg-secondary animate-bounce" style={{ animationDelay: '0.4s' }} />
                    </div>
                    
                    <p className="text-white/50 text-xs mt-2 sm:mt-3 md:mt-4">Video will be displayed here</p>
                  </div>

                  {/* Corner Accents */}
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 w-6 sm:w-8 h-6 sm:h-8 border-t-2 border-l-2 border-secondary/50" />
                  <div className="absolute top-2 sm:top-3 right-2 sm:right-3 w-6 sm:w-8 h-6 sm:h-8 border-t-2 border-r-2 border-secondary/50" />
                  <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 w-6 sm:w-8 h-6 sm:h-8 border-b-2 border-l-2 border-secondary/50" />
                  <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 w-6 sm:w-8 h-6 sm:h-8 border-b-2 border-r-2 border-secondary/50" />
                </div>
              </div>
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-5 sm:-bottom-6 md:-bottom-6 lg:-bottom-6 -left-5 sm:-left-6 md:-left-6 lg:-left-10 bg-card rounded-lg sm:rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-5 shadow-md sm:shadow-card-hover border border-border/50 animate-bounce-gentle">
              <p className="text-2xl sm:text-3xl font-serif font-bold text-foreground">10+</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Years of Excellence</p>
            </div>
          </div>

          {/* Right Side - Typography */}
          <div className="order-1 lg:order-2 px-2 sm:px-4 md:px-0">
            {/* Badge */}
            <div className="mb-6 sm:mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-secondary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary"></span>
                </span>
                <span>Admissions Open 2026</span>
              </div>
            </div>

            {/* Main Headline - Aggressive Typography */}
            <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight text-foreground">
                Master the
                <br />
                <span className="italic font-light">Future</span>
                <br />
                <span className="gradient-text-hero">of Tech.</span>
              </h1>
            </div>

            {/* Subtext - Geometric Sans */}
            <div className="animate-fade-in mt-5 sm:mt-6" style={{ animationDelay: "0.5s" }}>
              <p className="text-base sm:text-lg md:text-lg lg:text-xl leading-relaxed text-muted-foreground max-w-lg font-sans">
                Join India's premier tech education institute. Master in-demand skills with hands-on projects, industry mentors, and 100% placement assistance.
              </p>
            </div>

            {/* CTA Buttons */}
            <div 
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 animate-fade-in"
              style={{ animationDelay: "0.7s" }}
            >
              {/* Primary CTA with shimmer */}
              <Button 
                size="lg" 
                className="btn-shimmer rounded-full px-8 sm:px-10 py-6 sm:py-7 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
                asChild
              >
                <Link to="/courses" className="flex items-center justify-center gap-2">
                  Explore Courses 
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full px-8 sm:px-10 py-6 sm:py-7 text-base font-semibold border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 w-full sm:w-auto"
                asChild
              >
                <Link to="/about" className="flex items-center justify-center gap-2">
                  <Play className="h-5 w-5" /> 
                  Watch Story
                </Link>
              </Button>
            </div>

            {/* Quick Stats */}
            <div 
              className="mt-8 sm:mt-10 grid grid-cols-3 gap-4 sm:gap-6 animate-fade-in"
              style={{ animationDelay: "0.9s" }}
            >
              {[
                { value: "4100+", label: "Students" },
                { value: "835+", label: "Placed" },
                { value: "300+", label: "Partners" },
              ].map((stat) => (
                <div key={stat.label} className="text-left">
                  <p className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - Hidden on mobile */}
      <div className="hidden sm:flex absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce-gentle">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
          <div className="h-10 w-6 rounded-full border-2 border-border p-1">
            <div className="h-2 w-2 rounded-full bg-secondary animate-bounce mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;