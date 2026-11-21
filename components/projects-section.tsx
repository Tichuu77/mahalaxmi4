"use client"

import { useState } from "react"
import { Phone, CheckCircle2, Sparkles, Maximize2, Building2, MessageSquare } from "lucide-react"

type PlotCategory = {
  id: string
  title: string
  sizeRange: string
  facing: string
  priceStarting: string
  image: string
  tag: string
  highlights: string[]
}

const PLOT_COLLECTIONS: PlotCategory[] = [
  {
    id: "executive",
    title: "Executive Villa Plots",
    sizeRange: "1,130 – 1,500 Sq.Ft",
    facing: "East / West Facing Available",
    priceStarting: "Starting ₹35.4 Lakh*",
    image: "/m51-entrance-gate.jpeg",
    tag: "Most Popular",
    highlights: ["9m & 12m Concrete Roads", "Ideal for 3-4 BHK Villas", "Up to 90% Bank Loan"],
  },
  {
    id: "boulevard",
    title: "Premium Boulevard Plots",
    sizeRange: "1,800 – 2,500 Sq.Ft",
    facing: "Central Garden & Park Facing",
    priceStarting: "Pricing on Request",
    image: "/m51-clock-tower.jpeg",
    tag: "Garden Facing",
    highlights: ["12m & 18m Tree Boulevards", "Direct Park Frontage", "Spacious Private Lawns"],
  },
  {
    id: "clubhouse",
    title: "Clubhouse Enclave Plots",
    sizeRange: "1,500 – 2,200 Sq.Ft",
    facing: "Clubhouse & Turf Facing",
    priceStarting: "Lifestyle Premium",
    image: "/m51-football-ground.jpeg",
    tag: "Amenities Enclave",
    highlights: ["30-Sec Walk to Pool", "Steps from Sports Turfs", "Children’s Creche Nearby"],
  },
  {
    id: "estate",
    title: "Royal Estate Corner Plots",
    sizeRange: "3,000 – 5,000 Sq.Ft",
    facing: "Double-Side Open Corner",
    priceStarting: "Flagship Luxury",
    image: "/m51-reception.jpeg",
    tag: "Exclusive Release",
    highlights: ["Dual Road Frontages", "Maximum Privacy", "Perfect for Private Mansions"],
  },
]

// Secondary projects showcase: ONLY Ongoing projects with visual Ongoing badges
const otherOngoingProjects = [
  { title: "Mahalaxmi Nagar 50", location: "MOUZA - SHIVMADKA", status: "Ongoing", img: "/project_M-50.webp" },
  { title: "Mahalaxmi Nagar-30", location: "MOUZA - PIPLA", status: "Ongoing", img: "/project_M-30.webp" },
  { title: "Mahalaxmi Nagar-31", location: "MOUZA - PIPLA", status: "Ongoing", img: "/project_M-31.webp" },
  { title: "Mahalaxmi Nagar-38", location: "MOUZA - MHASALA", status: "Ongoing", img: "/project_M-38.webp" },
  { title: "Mahalaxmi Nagar-40", location: "MOUZA - KOTEWADA", status: "Ongoing", img: "/M-40-PROJECT.webp" },
  { title: "Mahalaxmi Nagar-45", location: "MOUZA - SUMTHANA", status: "Ongoing", img: "/project_M-45.jpg" },
  { title: "Mahalaxmi Nagar-46", location: "OUTER RING ROAD TOUCH", status: "Ongoing", img: "/project_M-46.jpg" },
  { title: "Mahalaxmi Nagar-47", location: "KORADI ROAD", status: "Ongoing", img: "/project_M-47.jpg" },
  { title: "Mahalaxmi Nagar-49", location: "MOUZA - SONDAPAR MIHAN", status: "Ongoing", img: "/project_M-49.jpeg" },
  { title: "Mahalaxmi Nagar-52", location: "HUDKESHWAR ROAD", status: "Ongoing", img: "/project_M-52.jpg" },
]

export function ProjectsSection() {
  const [modalImage, setModalImage] = useState<string | null>(null)

  const handleInquiry = (title: string, sizeRange: string) => {
    const text = `Hi, I am interested in ${title} (${sizeRange}) at Mahalaxmi Nagar 51 Anaya. Please share layout details and price breakdown.`
    window.open(`https://wa.me/919112086429?text=${encodeURIComponent(text)}`, "_blank")
  }

  return (
    <section id="projects" className="py-14 sm:py-20 bg-white border-b border-stone-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9862b]/15 text-[#a86a1a] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={12} className="text-[#C9862b]" />
            MAHARERA PP1190002602003 · NMRDA
          </div>
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-[#1e3831] leading-tight mb-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Plot Collections &amp; <span style={{ color: "#C9862b" }}>Master Plan</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Choose from 1,130 sq.ft to 5,000 sq.ft RERA sanctioned residential plots at Mouza Sumthana.
          </p>
        </div>

        {/* Masterplan Preview Banner */}
        <div className="mb-10 rounded-2xl overflow-hidden bg-stone-900 border border-stone-200 relative group">
          <div className="relative h-44 sm:h-64 overflow-hidden">
            <img
              src="/m51-club-aerial.jpeg"
              alt="Mahalaxmi Nagar 51 Masterplan"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-[#C9862b] bg-black/40 px-3 py-1 rounded-full backdrop-blur-xs">
                  78-Acre Integrated Township
                </span>
                <button
                  onClick={() => setModalImage("/m51-club-aerial.jpeg")}
                  className="bg-white/20 hover:bg-[#C9862b] text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 backdrop-blur-xs transition-colors cursor-pointer"
                >
                  <Maximize2 size={13} />
                  <span>Enlarge View</span>
                </button>
              </div>

              <div>
                <h3 className="text-lg sm:text-2xl font-bold mb-1">
                  Mahalaxmi Nagar 51 · Anaya Master Layout
                </h3>
                <p className="text-xs text-stone-300 max-w-lg hidden sm:block">
                  Low-density master plan with 524 sanctioned villa plots, wide concrete avenues, and central clubhouse amenities.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Clean Plot Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {PLOT_COLLECTIONS.map((plot) => (
            <div
              key={plot.id}
              className="rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-stone-100">
                  <img
                    src={plot.image}
                    alt={plot.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 bg-[#1e3831] text-[#C9862b] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {plot.tag}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] font-bold text-[#C9862b] block">{plot.sizeRange}</span>
                    <h4 className="text-base font-bold leading-tight drop-shadow-xs">{plot.title}</h4>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-stone-100 text-xs">
                    <span className="text-stone-500">Price Guide:</span>
                    <span className="font-bold text-[#1e3831]">{plot.priceStarting}</span>
                  </div>

                  <div className="space-y-1.5">
                    {plot.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-1.5 text-xs text-stone-600">
                        <CheckCircle2 size={13} className="text-[#C9862b] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 pt-0">
                <button
                  onClick={() => handleInquiry(plot.title, plot.sizeRange)}
                  className="w-full py-2.5 rounded-xl bg-[#1e3831] hover:bg-[#284a42] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 shadow-xs"
                >
                  <Phone size={12} className="text-[#C9862b]" />
                  <span>Inquire Price &amp; Layout</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* =========================================================================
            SECONDARY SHOWCASE: OTHER PROJECTS BY MAHALAXMI INFRA (ONGOING ONLY)
           ========================================================================= */}
        <div id="other-projects" className="rounded-3xl border border-stone-200 bg-gradient-to-b from-stone-50 to-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-stone-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#30534A]/10 flex items-center justify-center shrink-0">
                <Building2 size={20} className="text-[#1e3831]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-xl font-bold text-[#1e3831]">
                    Other Ongoing Projects
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    Ongoing Only
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">
                  Explore other premier active plotted layouts across Nagpur by Mahalaxmi Infra
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/919112086429?text=Hi%2C%20I%20want%20to%20know%20more%20about%20all%20ongoing%20projects%20by%20Mahalaxmi%20Infra."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-stone-300 hover:border-[#C9862b] text-xs font-bold text-stone-800 transition-colors shadow-xs"
            >
              <MessageSquare size={13} className="text-[#25D366]" />
              <span>Inquire All Projects</span>
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {otherOngoingProjects.map((p) => (
              <div
                key={p.title}
                className="group rounded-2xl border border-stone-200 overflow-hidden bg-white hover:border-[#C9862b]/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-28 sm:h-32 overflow-hidden bg-stone-100">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-2 left-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-[#1e3831]/90 backdrop-blur-xs text-[#C9862b] border border-[#C9862b]/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9862b] animate-ping" />
                        Ongoing
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <h5 className="font-bold text-xs sm:text-sm text-stone-900 leading-snug group-hover:text-[#C9862b] transition-colors">
                      {p.title}
                    </h5>
                    <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-1">{p.location}</p>
                  </div>
                </div>
                <div className="p-3 pt-0">
                  <a
                    href={`https://wa.me/919112086429?text=${encodeURIComponent(`Hi, I am interested in "${p.title}" (${p.location}). Could you share price and layout details?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-1.5 rounded-lg bg-stone-50 hover:bg-[#30534A]/10 text-[11px] font-bold text-[#1e3831] group-hover:text-[#C9862b] transition-colors flex items-center justify-center gap-1 border border-stone-200"
                  >
                    <span>Inquire Details</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Fullscreen Masterplan Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setModalImage(null)}
        >
          <div className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden p-3" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModalImage(null)}
              className="absolute top-5 right-5 z-10 bg-black/70 hover:bg-black text-white p-2 rounded-full cursor-pointer"
            >
              ✕
            </button>
            <img
              src={modalImage}
              alt="Full Masterplan"
              className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
            />
            <div className="p-2 text-center text-xs text-stone-600 font-semibold">
              Mahalaxmi Nagar 51 (Anaya) · RERA: PP1190002602003 · NMRDA Sanctioned
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
