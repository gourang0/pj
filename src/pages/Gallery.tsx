import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { X, Camera, Calendar, MapPin } from "lucide-react";

const categories = ["All", "Celebration", "Premises", "Prize Distribution", "Seminar", "Workshops"];

const galleryImages = [
  { id: 1, category: "Premises", title: "Modern Computer Lab", placeholder: "💻", description: "State-of-the-art lab facilities" },
  { id: 2, category: "Seminar", title: "Tech Talk Session", placeholder: "🎤", description: "Expert seminar on AI/ML" },
  { id: 3, category: "Celebration", title: "Diwali Celebration", placeholder: "🪔", description: "Festival of lights 2024" },
  { id: 4, category: "Prize Distribution", title: "Annual Awards", placeholder: "🏆", description: "Excellence awards ceremony" },
  { id: 5, category: "Premises", title: "Training Room", placeholder: "📚", description: "Interactive classroom" },
  { id: 6, category: "Seminar", title: "Career Workshop", placeholder: "💼", description: "Industry connect session" },
  { id: 7, category: "Celebration", title: "Ganesh Utsav", placeholder: "🙏", description: "Festival celebration" },
  { id: 8, category: "Prize Distribution", title: "Certificate Ceremony", placeholder: "📜", description: "Graduation day 2024" },
  { id: 9, category: "Premises", title: "Reception Area", placeholder: "🏢", description: "Welcome to Projection" },
  { id: 10, category: "Workshops", title: "Hackathon Event", placeholder: "⌨️", description: "24-hour coding marathon" },
  { id: 11, category: "Celebration", title: "New Year Event", placeholder: "🎉", description: "Welcome 2025" },
  { id: 12, category: "Workshops", title: "Web Dev Bootcamp", placeholder: "🌐", description: "Intensive training week" },
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  const filteredImages = selectedCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 mesh-gradient opacity-50" />
          <div className="absolute top-20 left-0 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl" />
          
          <div className="container relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-6">
                <Camera className="w-4 h-4" />
                Campus Life
              </span>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl xl:text-7xl">
                Our <span className="gradient-text-hero">Gallery</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                A glimpse of life at Projection Education Network
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-20 z-30 border-b border-border bg-background/80 backdrop-blur-xl py-6">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap justify-center gap-3"
            >
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="section-spacing">
          <div className="container">
            <motion.div
              layout
              className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredImages.map((image, index) => (
                  <motion.button
                    key={image.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedImage(image)}
                    className="group relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-border hover:shadow-elegant transition-all duration-300"
                  >
                    <div className="flex h-full items-center justify-center">
                      <span className="text-6xl group-hover:scale-125 transition-transform duration-300">
                        {image.placeholder}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-lg font-semibold text-background">{image.title}</p>
                      <p className="text-sm text-background/70">{image.category}</p>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredImages.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-lg text-muted-foreground">No images found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/95 backdrop-blur-xl p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute right-6 top-6 text-background hover:text-secondary transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X className="h-8 w-8" />
              </button>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="max-h-[85vh] max-w-4xl w-full overflow-hidden rounded-3xl bg-card border border-border shadow-elegant"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                  <span className="text-8xl">{selectedImage.placeholder}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold text-foreground">{selectedImage.title}</h3>
                  <p className="mt-2 text-muted-foreground">{selectedImage.description}</p>
                  <div className="mt-4 flex gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" /> 2024
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" /> Dewas Campus
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
