// src/pages/legal/Contact.tsx
import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  ChevronRight,
  Building2,
  Headphones,
  Calendar,
  Sparkles,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formSubject, setFormSubject] = useState("Product Inquiry");
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const text =
      `*New Contact Message – JS GALLOR (Mid-Range)*%0A%0A` +
      `*Name:* ${formName}%0A` +
      `*Email:* ${formEmail}%0A` +
      `*Phone:* ${formPhone}%0A` +
      `*Subject:* ${formSubject}%0A%0A` +
      `*Message:*%0A${formMessage}`;

    const whatsappUrl = `https://wa.me/918143678491?text=${text}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.open(whatsappUrl, "_blank");
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormName("");
    setFormEmail("");
    setFormPhone("");
    setFormSubject("Product Inquiry");
    setFormMessage("");
  };

  const contactCards = [
    {
      icon: Phone,
      title: "Call Us",
      subtitle: "Speak directly with our furniture & design specialists",
      details: ["+91 81436 78491", "+91 70758 48516"],
      actionLabel: "Call Now",
      actionHref: "tel:+918143678491",
    },
    {
      icon: Mail,
      title: "Email Us",
      subtitle: "Send your questions, design plans or order inquiries",
      details: ["info@jsgallor.com", "support@jsgallor.com"],
      actionLabel: "Send Email",
      actionHref: "mailto:info@jsgallor.com",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Chat",
      subtitle: "Instant quotes, live catalogs and order tracking",
      details: ["+91 81436 78491", "Mon – Sun • 24/7 Response"],
      actionLabel: "Chat on WhatsApp",
      actionHref: "https://wa.me/918143678491?text=Hello%20JS%20GALLOR,%20I%20have%20an%20inquiry.",
      highlight: true,
    },
    {
      icon: Clock,
      title: "Operating Hours",
      subtitle: "Customer service & experience center timing",
      details: [
        "Mon – Sat: 9:00 AM – 8:00 PM IST",
        "Sunday: 10:00 AM – 6:00 PM IST",
      ],
      actionLabel: "Visit Experience Center",
      actionHref: "#locations",
    },
  ];

  const locations = [
    {
      name: "Corporate Headquarters & Interior Architecture Studio",
      badge: "Interiors HQ & Design Lounge",
      subtitle: "Full Turnkey Interior Consultations, Material Atelier & 3D Walkthroughs",
      address:
        "WorkFlo Bizness Square, 4th Floor, Jubilee Enclave, HITEC City, Madhapur, Hyderabad, Telangana – 500081",
      phone: "+91 81436 78491 / +91 70758 48516",
      email: "info@jsgallor.com",
      timings: "Monday – Saturday: 9:00 AM – 8:00 PM",
      mapUrl: "https://maps.google.com/?q=WorkFlo+Bizness+Square+Madhapur+Hyderabad",
    },
    {
      name: "Central Experience Center & Central Warehouse",
      badge: "Walk-In Experience Center (Furniture & Interiors)",
      subtitle: "Live Modular Mockups, Mid-Range Dining & Living Sets, Carpentry Lab",
      address:
        "JS GALLOR Experience Center & Central Warehouse, Main Road, Near Metro Station Pillar 812, Uppal, Hyderabad, Telangana – 500039",
      phone: "+91 81436 78491 / +91 70758 48516",
      email: "support@jsgallor.com",
      timings: "Monday – Sunday: 10:00 AM – 8:30 PM",
      mapUrl: "https://maps.google.com/?q=Uppal+Hyderabad+Telangana",
    },
    {
      name: "Premium Showroom & Consultation Lounge",
      badge: "Signature Furniture & Design Lounge",
      subtitle: "Solid Teak & Oak Collections, Fabric Bar, Custom Layout Desk",
      address:
        "Road No. 12, Banjara Hills, Hyderabad, Telangana – 500034",
      phone: "+91 81436 78491 / +91 70758 48516",
      email: "sales@jsgallor.com",
      timings: "Monday – Sunday: 10:30 AM – 8:30 PM",
      mapUrl: "https://maps.google.com/?q=Road+No+12+Banjara+Hills+Hyderabad",
    },
    {
      name: "Bangalore Experience Pavilion & Studio",
      badge: "Furniture & Interior Experience Pavilion",
      subtitle: "Wardrobe Systems, Living Collections & Architect Advisory",
      address:
        "840, 100ft Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka – 560038",
      phone: "+91 81436 78491",
      email: "bangalore@jsgallor.com",
      timings: "Tuesday – Sunday: 10:00 AM – 8:00 PM",
      mapUrl: "https://maps.google.com/?q=Indiranagar+Bengaluru+Karnataka",
    },
  ];

  const faqs = [
    {
      q: "Can I customize the dimensions, fabrics, or finish of furniture?",
      a: "Yes! Most of our mid-range collections offer custom fabric options, wood finishes (Teak, Walnut, Oak), and dimension adjustments. You can discuss customized requirements with our design team through this contact page or via WhatsApp.",
    },
    {
      q: "How can I track the delivery status of my order?",
      a: "You can track your orders anytime under 'My Orders' in your profile, or WhatsApp our support team at +91 81436 78491 with your Order ID for real-time dispatch updates.",
    },
    {
      q: "Do you provide free room layout and furniture consultation?",
      a: "Yes, our interior architects provide complimentary consultation to help you choose the ideal sofa configurations, dining layouts, and bedroom storage setups.",
    },
    {
      q: "What warranty coverage is provided on JS GALLOR furniture?",
      a: "All mid-range furniture includes a 3 to 5-year structural warranty covering termite resistance, solid frame integrity, and high-density foam resilience.",
    },
  ];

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
              <span className="text-[#d6dfbd]">Contact Us</span>
            </div>
          </div>
        </nav>

        {/* Hero Header */}
        <section className="relative py-16 lg:py-20 text-center overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#4b5e29] to-[#556b2f]">
          <div className="container mx-auto px-4 relative z-10 max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#eef4df] text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
              <Headphones className="w-4 h-4 text-[#eef4df]" />
              <span>We're Here to Help</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#f4f7ec]">
              Get in Touch with JS GALLOR
            </h1>
            <p className="text-[#d6dfbd] text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
              Have questions about our furniture collections, custom finishes, or your order? Connect with our dedicated design & support team.
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 lg:py-16 container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between ${
                    card.highlight
                      ? "bg-[#3f4f22] border-[#a3b880] shadow-xl shadow-black/10 ring-1 ring-[#a3b880]/30"
                      : "bg-[#4b5e29] border-white/10 hover:border-white/20"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#eef4df]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#f4f7ec] mb-1">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[#d6dfbd] leading-relaxed mb-3">
                        {card.subtitle}
                      </p>
                      <div className="space-y-1">
                        {card.details.map((line, i) => (
                          <div
                            key={i}
                            className="text-sm font-medium text-[#f4f7ec]"
                          >
                            {line}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <a
                    href={card.actionHref}
                    target={card.actionHref.startsWith("http") ? "_blank" : undefined}
                    rel={card.actionHref.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="mt-6 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#eef4df] text-[#3f4f22] hover:bg-[#dde8c2] transition-colors"
                  >
                    <span>{card.actionLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        {/* Form and Quick Chat Section */}
        <section className="py-8 lg:py-12 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form */}
            <div className="lg:col-span-7 bg-[#4b5e29] rounded-2xl border border-white/10 p-6 sm:p-8 md:p-10 shadow-xl">
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#d6dfbd] font-semibold">
                  <MessageSquare className="w-4 h-4" />
                  <span>Send a Direct Message</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#f4f7ec]">
                  How Can We Assist You Today?
                </h2>
                <p className="text-sm text-[#d6dfbd]">
                  Fill out the form below and our team will get back to you within 2 business hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#3f4f22] border border-[#a3b880] flex items-center justify-center mx-auto text-[#eef4df]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#f4f7ec]">
                    Thank You! Message Sent
                  </h3>
                  <p className="text-sm text-[#d6dfbd] max-w-md mx-auto">
                    Your inquiry has been routed to our support team and forwarded via WhatsApp. We will contact you shortly.
                  </p>
                  <Button
                    onClick={handleReset}
                    className="bg-[#eef4df] text-[#3f4f22] hover:bg-[#dde8c2]"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#d6dfbd] mb-2">
                        Your Full Name *
                      </label>
                      <Input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="bg-[#3f4f22] border-[#5e7740] text-[#f7faef] placeholder:text-[#a6b68a] focus:border-[#eef4df]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#d6dfbd] mb-2">
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        className="bg-[#3f4f22] border-[#5e7740] text-[#f7faef] placeholder:text-[#a6b68a] focus:border-[#eef4df]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#d6dfbd] mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="e.g. rahul@example.com"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="bg-[#3f4f22] border-[#5e7740] text-[#f7faef] placeholder:text-[#a6b68a] focus:border-[#eef4df]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#d6dfbd] mb-2">
                        Subject / Topic
                      </label>
                      <select
                        value={formSubject}
                        onChange={(e) => setFormSubject(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-[#3f4f22] border border-[#5e7740] text-[#f7faef] focus:border-[#eef4df] focus:outline-none text-sm h-10"
                      >
                        <option value="Product Inquiry">Product Inquiry</option>
                        <option value="Order Tracking & Status">Order Tracking & Status</option>
                        <option value="Custom Furniture Request">Custom Furniture Request</option>
                        <option value="Interior Design Consultation">Interior Design Consultation</option>
                        <option value="Bulk & Commercial Order">Bulk & Commercial Order</option>
                        <option value="Warranty & Service Support">Warranty & Service Support</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#d6dfbd] mb-2">
                      Your Message or Details *
                    </label>
                    <Textarea
                      required
                      rows={4}
                      placeholder="Please share product names, questions or requirements..."
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      className="bg-[#3f4f22] border-[#5e7740] text-[#f7faef] placeholder:text-[#a6b68a] focus:border-[#eef4df]"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 bg-[#eef4df] text-[#3f4f22] hover:bg-[#dde8c2] font-semibold gap-2 h-11"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Sending..." : "Send Message & Open WhatsApp"}</span>
                  </Button>
                </form>
              )}
            </div>

            {/* Side Assistance & Direct Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#3f4f22] rounded-2xl border border-white/10 p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#eef4df]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#f4f7ec]">Need Quick Assistance?</h3>
                    <p className="text-xs text-[#d6dfbd]">Direct contact with our leadership team</p>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-[#d6dfbd]">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-black/10 border border-white/5">
                    <Phone className="w-4 h-4 mt-0.5 text-[#eef4df]" />
                    <div>
                      <div className="text-xs text-[#d6dfbd] uppercase tracking-wider font-bold">Direct Phone Support</div>
                      <a href="tel:+918143678491" className="font-semibold text-[#f4f7ec] hover:underline">
                        +91 81436 78491
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-black/10 border border-white/5">
                    <Mail className="w-4 h-4 mt-0.5 text-[#eef4df]" />
                    <div>
                      <div className="text-xs text-[#d6dfbd] uppercase tracking-wider font-bold">General Enquiries</div>
                      <a href="mailto:info@jsgallor.com" className="font-semibold text-[#f4f7ec] hover:underline">
                        info@jsgallor.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-black/10 border border-white/5">
                    <Calendar className="w-4 h-4 mt-0.5 text-[#eef4df]" />
                    <div>
                      <div className="text-xs text-[#d6dfbd] uppercase tracking-wider font-bold">Schedule an Appointment</div>
                      <div className="text-xs text-[#f4f7ec]">Book a dedicated slot with our interior architects.</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <a
                    href="https://wa.me/918143678491?text=Hello%20JS%20GALLOR,%20I%20would%20like%20to%20schedule%20a%20consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-semibold text-sm bg-[#25D366] text-white hover:bg-[#20ba59] transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat Directly on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Centers / Showrooms */}
        <section id="locations" className="py-12 lg:py-16 container mx-auto px-4 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#d6dfbd]">
              <Building2 className="w-4 h-4" />
              <span>Our Centers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f4f7ec]">
              Visit Our Experience Centers & Studios
            </h2>
            <p className="text-sm text-[#d6dfbd]">
              Walk into our state-of-the-art studios to explore materials, wood samples, and live furniture configurations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {locations.map((loc, idx) => (
              <div
                key={idx}
                className="bg-[#4b5e29] rounded-2xl border border-white/10 p-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#3f4f22] text-[#eef4df] border border-white/10">
                      {loc.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#f4f7ec] leading-snug">
                      {loc.name}
                    </h3>
                    {loc.subtitle && (
                      <p className="text-xs text-[#ffe8b3] font-medium mt-1">
                        {loc.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3 text-sm text-[#d6dfbd] pt-1">
                    <div className="flex gap-2.5 items-start">
                      <MapPin className="w-4 h-4 mt-0.5 text-[#eef4df] shrink-0" />
                      <span>{loc.address}</span>
                    </div>

                    <div className="flex gap-2.5 items-center">
                      <Phone className="w-4 h-4 text-[#eef4df] shrink-0" />
                      <a href={`tel:${loc.phone.split('/')[0].trim()}`} className="hover:text-white">
                        {loc.phone}
                      </a>
                    </div>

                    <div className="flex gap-2.5 items-center">
                      <Clock className="w-4 h-4 text-[#eef4df] shrink-0" />
                      <span className="text-xs">{loc.timings}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 text-[#f4f7ec] transition-colors border border-white/10"
                  >
                    <span>Get Directions on Map</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="py-12 lg:py-16 container mx-auto px-4 max-w-4xl border-t border-white/10">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f4f7ec]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#d6dfbd]">
              Quick answers to common questions about contacting us and visiting our studios.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-[#4b5e29] border border-white/10 rounded-xl p-5"
              >
                <h4 className="font-semibold text-[#f4f7ec] text-base mb-2">
                  {faq.q}
                </h4>
                <p className="text-sm text-[#d6dfbd] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}