"use client";
import Reveal from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Loader2, Send, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [selectedService, setSelectedService] = useState("SaaS");
  const [selectedBudget, setSelectedBudget] = useState("50k - 2L");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const services = ["SaaS", "Clinical ERP", "Mobile App", "Corporate", "Other"];

  // Updated to BDT Ranges
  const budgets = ["Under 50k", "50k - 2L", "2L - 5L", "Above 5L"];

  // --- FORM SUBMISSION LOGIC ---
  async function handleSubmit(event: any) {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.target);

    // Get the name from the form for custom branding
    const nameFromForm = formData.get("name") || "Potential Client";

    // 1. YOUR ACCESS KEY
    formData.append("access_key", "974cabbc-3294-4a54-9ffc-5215f16476ea");

    // 2. CUSTOM SENDER NAME (Fixes "Notification" issue)
    formData.append("from_name", `${nameFromForm} | Octesy`);

    // 3. CUSTOM SUBJECT LINE
    formData.append("subject", `New Project Inquiry from ${nameFromForm}`);

    formData.append("subject", "New Octesy Inquiry");

    // 4. ADD SELECTED CHIPS
    formData.append("service_type", selectedService);
    formData.append("investment_range_bdt", selectedBudget);

    // 5. Inside handleSubmit function in Contact.tsx
    formData.append("replyto", formData.get("email") as string);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        setIsSubmitting(false);
        event.target.reset();
      } else {
        console.error("Submission Error", data);
        alert(`Submission failed: ${data.message}`);
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Network Error", error);
      alert("Network error. Please check your connection.");
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="py-40 bg-zinc-950 px-6 relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-[#8CC63F]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-5 space-y-12">
            <div>
              <Reveal>
                <h2 className="text-6xl md:text-8xl font-heading font-black text-white leading-[0.85] uppercase tracking-tighter">
                  Tell us about <br /> your{" "}
                  <span className="text-[#8CC63F]">Project</span>
                </h2>
              </Reveal>
            </div>

            <div className="space-y-6">
              {[
                { icon: Clock, text: "Response within 12 hours" },
                { icon: ShieldCheck, text: "NDA ready for signing" },
                { icon: CheckCircle2, text: "Direct engineer access" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-zinc-400">
                  <item.icon size={20} className="text-[#8CC63F]" />
                  <span className="font-bold text-sm uppercase tracking-widest">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10">
              <p className="text-zinc-600 text-[10px] font-black uppercase tracking-widest mb-2">
                Direct Channel
              </p>
              <a
                href="mailto:OCTESYBD@GMAIL.COM"
                className="text-2xl font-heading font-bold text-white hover:text-[#8CC63F] transition-colors"
              >
                OCTESYBD@GMAIL.COM
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/5 border border-white/10 p-8 md:p-16 rounded-[60px] backdrop-blur-3xl shadow-2xl">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 space-y-6"
              >
                <div className="w-20 h-20 bg-[#8CC63F] rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_#8CC63F]">
                  <CheckCircle2 size={40} className="text-black" />
                </div>
                <h3 className="text-3xl font-heading font-black text-white uppercase">
                  Transmission Received
                </h3>
                <p className="text-zinc-400">
                  Our engineers are reviewing your project data. Expect a
                  response within 12 hours.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="text-[#8CC63F] font-black uppercase text-xs tracking-widest pt-4"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="space-y-4">
                  <label className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">
                    Select System Type
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {services.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedService(s)}
                        className={`px-6 py-3 rounded-full text-[10px] font-black uppercase transition-all ${selectedService === s ? "bg-[#8CC63F] text-black shadow-[0_0_20px_rgba(140,198,63,0.2)]" : "bg-white/5 text-white border border-white/10 hover:border-white/30"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">
                    Investment Range (BDT)
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setSelectedBudget(b)}
                        className={`px-6 py-3 rounded-full text-[10px] font-black uppercase transition-all ${selectedBudget === b ? "bg-white text-black" : "bg-white/5 text-white border border-white/10 hover:border-white/30"}`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="FULL NAME"
                    className="w-full bg-transparent border-b border-white/20 py-4 text-white font-heading font-bold focus:border-[#8CC63F] outline-none transition-colors"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="EMAIL ADDRESS"
                    className="w-full bg-transparent border-b border-white/20 py-4 text-white font-heading font-bold focus:border-[#8CC63F] outline-none transition-colors"
                  />
                </div>

                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="PROJECT DETAILS & OBJECTIVES"
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white font-heading font-bold focus:border-[#8CC63F] outline-none transition-colors resize-none"
                />

                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="group w-full py-6 rounded-3xl bg-white text-black font-black uppercase tracking-widest text-sm flex items-center justify-center gap-4 hover:bg-[#8CC63F] transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin text-black" size={24} />
                  ) : (
                    <>
                      <span>Initialize Transmission</span>
                      <Send
                        size={18}
                        className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
