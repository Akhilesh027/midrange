import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import {
  HelpCircle,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Truck,
  MessageCircle,
  PhoneCall,
  Search,
  ChevronRight,
  Armchair,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  q: string;
  a: string;
  category: "customization" | "delivery" | "warranty" | "materials" | "experience";
}

const FAQ_CATEGORIES = [
  { id: "all", label: "All Questions", icon: HelpCircle },
  { id: "customization", label: "Customization & Finishes", icon: Sparkles },
  { id: "materials", label: "Materials & Quality", icon: Layers },
  { id: "delivery", label: "Delivery & Setup", icon: Truck },
  { id: "warranty", label: "Warranty & Support", icon: ShieldCheck },
  { id: "experience", label: "Consultation & Studios", icon: Armchair },
] as const;

const FAQ_DATA: FAQItem[] = [
  {
    category: "customization",
    q: "Can I customize the dimensions, fabrics, or finish of furniture?",
    a: "Yes! Most of our mid-range collections offer custom fabric options, premium wood finishes (Teak, Walnut, Oak, and Natural Ash), and custom dimensional adjustments. You can discuss your room measurements and color preferences with our design team through our contact page or directly via WhatsApp.",
  },
  {
    category: "customization",
    q: "Do you offer modular wardrobe and kitchen customizations in this range?",
    a: "Yes, our mid-range modular collections feature customizable layouts, internal drawer organizers, soft-close hardware, and high-pressure laminate finishes designed to maximize durability and space efficiency in modern apartments and homes.",
  },
  {
    category: "materials",
    q: "What types of wood and materials are used in JS GALLOR mid-range furniture?",
    a: "We construct our mid-range pieces using kiln-dried solid hardwood frames, premium BWP/BWR grade plywood, anti-sag spring systems, and high-density 32+ to 40+ density foams. We avoid low-density particle boards on structural components to ensure decades of lasting performance.",
  },
  {
    category: "materials",
    q: "Are the fabrics and upholstery stain-resistant and easy to maintain?",
    a: "Our sofas and dining chairs use high-GSM performance fabrics, leatherettes, and water-repellent weaves that resist stains and daily wear. For routine care, simply dust with a vacuum brush or wipe gently with a damp microfiber cloth.",
  },
  {
    category: "delivery",
    q: "How does delivery and assembly work?",
    a: "We offer end-to-end safe logistics with doorstep delivery and professional on-site assembly by experienced technicians. Our team unboxes the furniture, securely positions it in your desired room, completes all hardware alignments, and cleans up the packaging materials.",
  },
  {
    category: "delivery",
    q: "How can I track the delivery status of my order?",
    a: "You can track your order anytime under 'My Orders' in your account profile, or message our customer care team on WhatsApp at +91 81436 78491 with your Order ID for real-time dispatch and transit updates.",
  },
  {
    category: "warranty",
    q: "What warranty coverage is provided on JS GALLOR mid-range furniture?",
    a: "All mid-range furniture items include a 3 to 5-year structural warranty covering termite resistance, solid frame integrity, and high-density foam resilience, alongside warranty protection on all functional hinges and drawer channels.",
  },
  {
    category: "warranty",
    q: "What is your replacement or damaged goods protocol?",
    a: "We inspect every piece during delivery and installation. In the rare event of any transit blemish or manufacturing imperfection, our support team immediately initiates a prompt part replacement or on-site restoration at zero additional cost to you.",
  },
  {
    category: "experience",
    q: "Do you provide free room layout and furniture consultation?",
    a: "Yes, our interior specialists offer complimentary consultations to help you choose ideal sofa configurations, dining capacities, and bedroom storage layouts that match your floor plan and interior color scheme.",
  },
  {
    category: "experience",
    q: "Can I visit your Experience Center to check samples and finish palettes?",
    a: "Certainly! You are warmly welcome to visit our Experience Center & Office at 3rd Floor, Plot No. 288, Road No. 1, Bhagayath Layout, Uppal, Hyderabad, Telangana 500039. We are open Monday to Sunday from 10:00 AM to 8:30 PM.",
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesCategory =
      activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleWhatsAppInquiry = () => {
    const msg = encodeURIComponent(
      "Hello JS GALLOR, I have a question regarding your mid-range furniture collections."
    );
    window.open(`https://wa.me/918143678491?text=${msg}`, "_blank");
  };

  return (
    <Layout>
      <div className="min-h-screen bg-[#556b2f] text-[#f4f7ec]">
        {/* Breadcrumbs */}
        <nav className="bg-[#4b5e29] py-3 border-b border-white/10">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-[#eef4df] hover:underline">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-[#d6dfbd]" />
              <span className="text-[#d6dfbd]">Frequently Asked Questions</span>
            </div>
          </div>
        </nav>

        {/* Hero Header */}
        <section className="relative py-16 lg:py-20 text-center overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#4b5e29] to-[#556b2f]">
          <div className="container mx-auto px-4 relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#eef4df] text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
              <HelpCircle className="w-4 h-4 text-[#eef4df]" />
              <span>Customer Help & Answers</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f4f7ec]">
              Frequently Asked Questions
            </h1>

            <p className="text-[#d6dfbd] text-sm sm:text-base font-light leading-relaxed">
              Find detailed answers to questions regarding our furniture collections,
              customization options, warranty guarantees, delivery timelines, and experience center visits.
            </p>

            {/* Search Input */}
            <div className="pt-4 max-w-lg mx-auto">
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-4 h-4 text-[#ffe8b3] pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search questions (e.g., custom size, delivery, warranty)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-full bg-[#3f4f22] border border-white/20 text-[#f4f7ec] placeholder-[#d6dfbd]/60 text-sm focus:outline-none focus:border-[#ffe8b3] focus:ring-1 focus:ring-[#ffe8b3] transition-all"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Bar */}
        <section className="py-6 border-b border-white/10 bg-[#4b5e29]/70 sticky top-16 lg:top-20 z-30 backdrop-blur-md">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
              {FAQ_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setOpenIndex(null);
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                      isActive
                        ? "bg-[#ffe8b3] text-[#3f4f22] font-semibold shadow-md"
                        : "bg-[#3f4f22] text-[#d6dfbd] hover:bg-white/10 hover:text-white border border-white/10"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Accordion List */}
        <section className="py-12 lg:py-16 container mx-auto px-4 max-w-4xl">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-16 space-y-3 bg-[#4b5e29] rounded-2xl border border-white/10 p-8">
              <HelpCircle className="w-10 h-10 text-[#ffe8b3]/60 mx-auto" />
              <h3 className="text-lg font-semibold text-white">No matching questions found</h3>
              <p className="text-xs text-[#d6dfbd]">
                Try adjusting your search query or select another category.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="mt-2 text-xs text-[#ffe8b3] underline hover:text-white"
              >
                Reset search filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl transition-all duration-300 border ${
                      isOpen
                        ? "bg-[#3f4f22] border-[#ffe8b3]/40 shadow-lg shadow-black/20"
                        : "bg-[#4b5e29] border-white/10 hover:border-white/20"
                    }`}
                  >
                    <button
                      onClick={() => handleToggle(idx)}
                      className="w-full p-6 text-left flex items-start justify-between gap-4 focus:outline-none"
                    >
                      <span className="font-semibold text-sm sm:text-base text-[#f7ecd7] leading-snug">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#ffe8b3] shrink-0 mt-0.5 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-[#d6dfbd] leading-relaxed border-t border-white/10">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}

          {/* Need More Assistance Banner */}
          <div className="mt-16 p-8 md:p-10 rounded-2xl bg-gradient-to-r from-[#3f4f22] via-[#4b5e29] to-[#3f4f22] border border-white/20 text-center space-y-4 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Still Have Questions or Need Custom Advice?
            </h3>
            <p className="text-xs sm:text-sm text-[#d6dfbd] max-w-xl mx-auto leading-relaxed">
              Our design consultants are ready to assist you with floor plans, wood finish samples, fabric swatches, and custom orders.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={handleWhatsAppInquiry}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ffe8b3] hover:bg-[#edd094] text-[#3f4f22] text-xs font-bold tracking-wider uppercase transition-colors shadow-lg"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}