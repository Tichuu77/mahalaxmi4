"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { X, Sparkles, Phone, User, Home, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react"
import { normalizePhone10, isBlockedOrFakePhone10, recordSubmittedPhone } from "@/lib/form-protection"

export function ContactPopup() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState("")
  const [mobile, setMobile] = useState("")
  const [plotCategory, setPlotCategory] = useState("Executive Villa Plot (1,130 – 1,500 Sq.Ft)")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  useEffect(() => {
    // Show on first-time open unless already dismissed or submitted in this session
    if (typeof window !== "undefined") {
      const hideOnce = sessionStorage.getItem("hideContactPopupOnce")
      const submitted = localStorage.getItem("formSubmitted")

      if (!hideOnce && !submitted) {
        // Smooth entrance on page load
        const timer = setTimeout(() => {
          setIsOpen(true)
        }, 800)
        return () => clearTimeout(timer)
      }
    }
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    if (typeof window !== "undefined") {
      sessionStorage.setItem("hideContactPopupOnce", "true")
    }
  }

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 10)
    setMobile(raw)
    if (errorMsg) setErrorMsg("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg("")

    const trimmedName = name.trim()
    const phone10 = normalizePhone10(mobile.trim())

    if (!trimmedName) {
      setErrorMsg("Please enter your full name.")
      return
    }

    if (isBlockedOrFakePhone10(phone10)) {
      setErrorMsg("Please enter a valid 10-digit mobile number.")
      return
    }

    setIsSubmitting(true)

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          mobile: phone10,
          phone: phone10,
          plotCategory,
          subject: `New Inquiry: Mahalaxmi Nagar 51 (${plotCategory}) - Quick Popup`,
          message: `Project: Mahalaxmi Nagar 51 (Anaya Township)\nName: ${trimmedName}\nMobile: ${phone10}\nInterested Plot: ${plotCategory}\nLead Type: First-Time Website Popup`,
        }),
      })

      if (typeof window !== "undefined") {
        sessionStorage.setItem("hideContactPopupOnce", "true")
        localStorage.setItem("formSubmitted", "true")
        localStorage.setItem("formSubmittedAt", String(Date.now()))
        recordSubmittedPhone(phone10)
      }

      setIsOpen(false)
      router.push("/thank-you")
    } catch {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("hideContactPopupOnce", "true")
        localStorage.setItem("formSubmitted", "true")
        recordSubmittedPhone(phone10)
      }
      setIsOpen(false)
      router.push("/thank-you")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose()
      }}
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden transform transition-all animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          type="button"
          aria-label="Close dialog"
          className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-all active:scale-95"
        >
          <X size={18} />
        </button>

        {/* Modal Top Header */}
        <div className="bg-[#1e3831] text-white p-5 sm:p-6 pb-6 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#C9862b]/20 rounded-full blur-2xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C9862b]/20 text-[#f5caa0] text-[10px] font-bold uppercase tracking-wider mb-2">
            <Sparkles size={11} className="text-[#C9862b]" />
            MAHARERA PP1190002602003 · NMRDA
          </div>

          <h3
            className="text-xl sm:text-2xl font-extrabold leading-tight"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Mahalaxmi Nagar 51 <span className="text-[#C9862b]">Anaya</span>
          </h3>

          <p className="text-xs text-stone-200 mt-1">
            Get instant plot price sheet, layout map &amp; VIP site visit pickup across Nagpur.
          </p>

          <div className="flex items-center gap-3 mt-3 text-[11px] text-stone-300">
            <span className="flex items-center gap-1">
              <ShieldCheck size={13} className="text-[#C9862b]" />
              Clear RL Title
            </span>
            <span className="text-white/40">•</span>
            <span className="flex items-center gap-1">
              <CheckCircle2 size={13} className="text-[#C9862b]" />
              Up to 90% Loan
            </span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-3.5 bg-white">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
              Your Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <User size={15} />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (errorMsg) setErrorMsg("")
                }}
                required
                placeholder="e.g. Rahul Sharma"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-stone-900 text-sm focus:border-[#C9862b] focus:bg-white focus:outline-none transition-all placeholder:text-stone-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <Phone size={15} />
              </div>
              <input
                type="tel"
                value={mobile}
                onChange={handleMobileChange}
                required
                maxLength={10}
                placeholder="10-digit mobile number"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-stone-900 text-sm focus:border-[#C9862b] focus:bg-white focus:outline-none transition-all placeholder:text-stone-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
              Plot Collection Interested
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                <Home size={15} />
              </div>
              <select
                value={plotCategory}
                onChange={(e) => setPlotCategory(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-stone-900 text-xs sm:text-sm focus:border-[#C9862b] focus:bg-white focus:outline-none transition-all"
              >
                <option value="Executive Villa Plot (1,130 – 1,500 Sq.Ft)">
                  Executive Villa Plot (1,130 – 1,500 Sq.Ft)
                </option>
                <option value="Premium Boulevard Plot (1,800 – 2,500 Sq.Ft)">
                  Premium Boulevard Plot (1,800 – 2,500 Sq.Ft)
                </option>
                <option value="Clubhouse Enclave Plot (1,500 – 2,200 Sq.Ft)">
                  Clubhouse Enclave Plot (1,500 – 2,200 Sq.Ft)
                </option>
                <option value="Royal Estate Corner Plot (3,000 – 5,000 Sq.Ft)">
                  Royal Estate Corner Plot (3,000 – 5,000 Sq.Ft)
                </option>
                <option value="Schedule Free VIP Site Visit">
                  Schedule Free VIP Site Visit
                </option>
              </select>
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-red-600 bg-red-50 p-2 rounded-lg border border-red-200">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-4 rounded-xl text-white font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            style={{
              background: "linear-gradient(135deg, #1e3831 0%, #2b5046 100%)",
            }}
          >
            {isSubmitting ? (
              <span>Submitting Details…</span>
            ) : (
              <>
                <span>Get Instant Layout &amp; Pricing</span>
                <ArrowRight size={15} className="text-[#C9862b]" />
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-stone-500 text-center">
            <span>Or call sales desk directly:</span>
            <a
              href="tel:+919112086429"
              className="font-bold text-[#1e3831] hover:text-[#C9862b] transition-colors"
            >
              +91 9112086429
            </a>
          </div>
        </form>

      </div>
    </div>
  )
}
