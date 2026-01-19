import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

const FloatingWhatsApp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = "919617569993"; // Projection WhatsApp number
  const message = "Hi! I'm interested in learning more about your courses at Projection Education Network.";

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat bubble */}
      <div
        className={`transform transition-all duration-300 ${
          isOpen
            ? "translate-y-0 opacity-100 scale-100"
            : "translate-y-4 opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="bg-card border border-border rounded-2xl shadow-elegant p-4 max-w-[280px] animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">Projection Support</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Typically replies within minutes
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            👋 Hi there! How can we help you today?
          </p>
          <button
            onClick={handleClick}
            className="mt-3 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-medium py-2.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ripple-effect"
          >
            <MessageCircle className="w-4 h-4" />
            Start Chat
          </button>
        </div>
      </div>

      {/* Main floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`group relative w-16 h-16 rounded-full transition-all duration-300 flex items-center justify-center ${
          isOpen
            ? "bg-foreground hover:bg-foreground/90 rotate-90 shadow-lg"
            : "bg-[#25D366] hover:bg-[#20BD5A] hover:scale-110 shadow-[0_4px_20px_rgba(37,211,102,0.5)]"
        }`}
        aria-label="WhatsApp Chat"
      >
        {isOpen ? (
          <X className="w-7 h-7 text-background transition-transform" />
        ) : (
          <MessageCircle className="w-7 h-7 text-white transition-transform group-hover:scale-110" />
        )}
      </button>
    </div>
  );
};

export default FloatingWhatsApp;
