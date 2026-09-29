import React, { useState, useEffect } from "react";
import { Star, CheckCircle, Quote, ShieldCheck, Truck, MapPin, Sparkles, Award } from "lucide-react";

export interface MidrangeReview {
  id: string;
  clientName: string;
  locality: string;
  city: string;
  furnitureBought: string;
  material: string;
  rating: number;
  deliveryDate: string;
  quote: string;
  avatar: string;
}

const MIDRANGE_TESTIMONIALS: MidrangeReview[] = [
  {
    id: "mr-1",
    clientName: "Dr. Vikram & Shweta Reddy",
    locality: "Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    furnitureBought: "Grand Solid Teak 6-Seater Dining Set & Upholstered Chairs",
    material: "100% Seasoned Burma Teak & Premium Chenille",
    rating: 5,
    deliveryDate: "Delivered & Assembled in 4 Days",
    quote: "The craftsmanship on the teak dining table is exceptional. The wood grain is rich and the joinery is rock-solid. Signature Spaces gave us showroom luxury at direct-to-home pricing. Absolutely delighted!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mr-2",
    clientName: "Siddharth Menon",
    locality: "Indiranagar, Bangalore",
    city: "Bangalore",
    furnitureBought: "L-Shaped Modular Reversible Sectional with Ottoman",
    material: "High-Density HR Foam & Stain-Resistant Bouclé",
    rating: 5,
    deliveryDate: "Delivered in 5 Days",
    quote: "Finding a sofa that combines deep-seat lounging comfort with sleek modern proportions was tough until we found JS GALLOR. The high-resilience foam doesn't sag and the fabric feels ultra-luxurious.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mr-3",
    clientName: "Pooja & Arvind Krishnan",
    locality: "Gachibowli, Hyderabad",
    city: "Hyderabad",
    furnitureBought: "King-Size Upholstered Storage Bed & Fluted Nightstands",
    material: "Natural Oak Veneer & Hydraulic Marine Core",
    rating: 5,
    deliveryDate: "Delivered in 4 Days",
    quote: "The fluted detail on the headboard and matching nightstands looks like something straight out of an Architectural Digest feature. The hydraulic storage is heavy-duty and whisper-quiet.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mr-4",
    clientName: "Meera & Rajesh Nambiar",
    locality: "Koramangala, Bangalore",
    city: "Bangalore",
    furnitureBought: "Fluted Console Credenza & Ergonomic Accent Armchairs",
    material: "Solid Ashwood & Brass Accent Trims",
    rating: 5,
    deliveryDate: "Delivered in 3 Days",
    quote: "The brass accents on the fluted credenza bring an immediate sense of warmth to our living room. The delivery team took great care during transit and installation.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  },
];

export const FurnitureTestimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Auto-scroll every 5.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MIDRANGE_TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const activeReview = MIDRANGE_TESTIMONIALS[activeIndex] || MIDRANGE_TESTIMONIALS[0];

  return (
    <section
      id="customer-reviews"
      className="py-16 md:py-24 bg-[#455624] text-[#f4f7ec] border-y border-white/10 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[350px] bg-[#d4af37]/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 pb-6 border-b border-white/10 gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#ffe8b3] text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#ffe8b3]" />
              <span>Verified Homeowner Ledger</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#f7faef] tracking-tight">
              Crafted for Comfort. <span className="text-[#ffe8b3]">Adored in Living Spaces.</span>
            </h2>
            <p className="text-sm text-[#d6dfbd]">
              Explore genuine reviews from homeowners who transformed their residences with Signature Spaces mid-range furniture collections.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#3c4a1e] border border-white/10 shadow-md flex items-center gap-4 self-start lg:self-end">
            <div className="text-right">
              <div className="text-xl font-bold text-[#f7faef]">4.9 / 5.0</div>
              <div className="text-[11px] text-[#d6dfbd]">Verified Signature Buyers</div>
            </div>
            <div className="flex gap-1 text-[#ffe8b3]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </div>
        </div>

        {/* Spotlight & Ledger Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Spotlight Card */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-[#3f4f22] border border-white/15 hover:border-[#ffe8b3]/50 shadow-xl flex flex-col justify-between relative overflow-hidden transition-all">
            <Quote className="absolute -top-4 -right-4 w-32 h-32 text-white/5 pointer-events-none" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#ffe8b3] font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>CLIENT VERIFICATION 0{activeIndex + 1} OF 0{MIDRANGE_TESTIMONIALS.length}</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Verified Furniture Delivery</span>
                </div>
              </div>

              <blockquote className="text-lg sm:text-xl leading-relaxed text-[#f7faef] font-medium mb-6 italic">
                "{activeReview.quote}"
              </blockquote>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={activeReview.avatar}
                  alt={activeReview.clientName}
                  className="w-12 h-12 rounded-xl object-cover border-2 border-[#ffe8b3] shadow-md"
                />
                <div>
                  <h4 className="font-bold text-[#f7faef] text-base">
                    {activeReview.clientName}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-[#d6dfbd] mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ffe8b3] shrink-0" />
                    <span>{activeReview.locality}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#34421b] border border-white/10 text-xs">
                <div>
                  <div className="text-[#bfae87] text-[11px]">Furniture Piece:</div>
                  <div className="font-semibold text-[#f7faef] mt-0.5 truncate">{activeReview.furnitureBought}</div>
                </div>
                <div>
                  <div className="text-[#bfae87] text-[11px]">Material Spec:</div>
                  <div className="font-semibold text-[#ffe8b3] mt-0.5 truncate">{activeReview.material}</div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-[#bfae87] text-[11px]">Delivery & Setup:</div>
                  <div className="font-semibold text-emerald-300 mt-0.5">{activeReview.deliveryDate}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Ledger Stack */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between px-1 text-xs uppercase tracking-wider font-bold text-[#d6dfbd]">
              <span>Customer Ledger Index</span>
              <span className="text-[#ffe8b3] text-[11px]">Auto-scrolling (Click to read)</span>
            </div>

            {MIDRANGE_TESTIMONIALS.map((review, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <div
                  key={review.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isCurrent
                      ? "bg-[#3f4f22] border-[#ffe8b3] shadow-lg scale-[1.01]"
                      : "bg-[#3c4a1e]/70 border-white/10 hover:border-white/20 hover:bg-[#3f4f22]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#ffe8b3] font-bold">0{idx + 1}</span>
                      <h4 className="font-semibold text-sm text-[#f7faef]">{review.clientName}</h4>
                    </div>
                    <div className="flex gap-0.5 text-[#ffe8b3]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-[#d6dfbd] line-clamp-2 leading-relaxed mb-2">
                    "{review.quote}"
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-[#cdbf9e] pt-1.5 border-t border-white/10">
                    <span className="truncate max-w-[180px]">{review.furnitureBought}</span>
                    <span className="text-[#ffe8b3] font-medium">{review.locality.split(",")[0]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trust Badges Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#3f4f22] border border-white/10 shadow-md flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-[#ffe8b3]" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#f7faef]">White-Glove Delivery & Assembly</div>
              <div className="text-xs text-[#d6dfbd]">Professional unboxing & room-placement</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#3f4f22] border border-white/10 shadow-md flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#ffe8b3]" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#f7faef]">5-Year Structural Warranty</div>
              <div className="text-xs text-[#d6dfbd]">Solid hardwood frames & anti-sag foam</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#3f4f22] border border-white/10 shadow-md flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#ffe8b3]" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#f7faef]">100% Solid Seasoned Wood</div>
              <div className="text-xs text-[#d6dfbd]">Kiln-dried Burmese Teak, Sheesham & Oak</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
