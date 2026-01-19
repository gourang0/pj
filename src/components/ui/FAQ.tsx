import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What are the eligibility criteria for your courses?",
    answer: "Eligibility varies by course. Most development courses require a graduate degree (BE/BCA/MCA/BSc), while design and marketing courses are open from 12th pass onwards. Beginner courses have no prerequisites.",
  },
  {
    question: "Do you provide placement assistance?",
    answer: "Yes! We offer 100% placement assistance with 300+ partner companies. Our dedicated placement cell helps with resume building, mock interviews, and connects you directly with hiring companies.",
  },
  {
    question: "What is the course fee structure?",
    answer: "Course fees range from ₹7,500 to ₹35,000 depending on the program duration and depth. We offer flexible payment options including EMI facilities. Contact us for detailed fee breakdowns.",
  },
  {
    question: "Are the classes online or offline?",
    answer: "We offer both options! You can attend classes at our Dewas campus or join live online sessions. All students get access to recorded lectures and study materials.",
  },
  {
    question: "How long are the courses?",
    answer: "Course durations vary from 2 months (soft skills training) to 6 months (full-stack development). Most professional certification courses are 3-6 months long.",
  },
  {
    question: "Do I get a certificate after completion?",
    answer: "Yes, all courses include industry-recognized certification upon successful completion. Our certificates are valued by employers across India.",
  },
  {
    question: "Can I take multiple courses?",
    answer: "Absolutely! Many students combine courses for a comprehensive skill set. We offer package discounts for students enrolling in multiple courses.",
  },
  {
    question: "What is the batch size?",
    answer: "We maintain small batch sizes of 15-20 students to ensure personalized attention. This allows trainers to focus on individual progress and provide hands-on guidance.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-spacing bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
            Got Questions?
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Frequently Asked <span className="gradient-text-hero">Questions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our courses, fees, and placement support
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="mb-3"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className={`w-full text-left p-5 rounded-2xl transition-all duration-300 flex items-center justify-between gap-4 ${
                  openIndex === index
                    ? "bg-card shadow-elegant border border-border"
                    : "bg-card/50 hover:bg-card border border-transparent hover:border-border"
                }`}
              >
                <span className={`font-semibold transition-colors ${
                  openIndex === index ? "text-foreground" : "text-foreground/80"
                }`}>
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-secondary transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-3">
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
