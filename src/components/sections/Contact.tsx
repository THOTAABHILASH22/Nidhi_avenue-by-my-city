// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";

// export default function Contact() {
//   return (
//     <section id="contact" className="py-24 bg-card border-t border-primary/20">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//           >
//             <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Get in Touch</h2>
//             <h3 className="text-3xl md:text-5xl font-serif text-white mb-6">Secure Your Plot <span className="italic text-primary">Today</span></h3>
//             <p className="text-muted-foreground mb-10 text-lg font-light leading-relaxed">
//               Reach out to our experts to schedule a site visit, receive the brochure, or get detailed pricing information.
//             </p>

//             <div className="space-y-6">
//               <div className="flex gap-4 items-start">
//                 <div className="w-12 h-12 rounded-none border border-primary/30 flex items-center justify-center shrink-0 text-primary">
//                   <span className="font-serif italic text-xl">P</span>
//                 </div>
//                 <div>
//                   <h4 className="text-white font-serif text-lg mb-1">Phone</h4>
//                   <p className="text-muted-foreground">+91 9059914445</p>
//                 </div>
//               </div>
//               <div className="flex gap-4 items-start">
//                 <div className="w-12 h-12 rounded-none border border-primary/30 flex items-center justify-center shrink-0 text-primary">
//                   <span className="font-serif italic text-xl">E</span>
//                 </div>
//                 <div>
//                   <h4 className="text-white font-serif text-lg mb-1">Email</h4>
//                   <p className="text-muted-foreground">info.mycityinfra@gmail.com</p>
//                 </div>
//               </div>
//               <div className="flex gap-4 items-start">
//                 <div className="w-12 h-12 rounded-none border border-primary/30 flex items-center justify-center shrink-0 text-primary">
//                   <span className="font-serif italic text-xl">L</span>
//                 </div>
//                 <div>
//                   <h4 className="text-white font-serif text-lg mb-1">Location</h4>
//                   <p className="text-muted-foreground">Bahadurpet, Alair, Telangana</p>
//                 </div>
//               </div>
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="bg-background border border-primary/20 p-8 sm:p-10"
//           >
//             <h4 className="text-2xl font-serif text-white mb-8">Enquire Now</h4>
//             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
//               <div className="space-y-2">
//                 <label className="text-xs uppercase tracking-widest text-muted-foreground">Full Name</label>
//                 <Input className="bg-card border-primary/20 focus-visible:ring-primary rounded-none h-12" placeholder="John Doe" />
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                 <div className="space-y-2">
//                   <label className="text-xs uppercase tracking-widest text-muted-foreground">Phone Number</label>
//                   <Input className="bg-card border-primary/20 focus-visible:ring-primary rounded-none h-12" placeholder="+91 XXXXX XXXXX" />
//                 </div>
//                 <div className="space-y-2">
//                   <label className="text-xs uppercase tracking-widest text-muted-foreground">Email Address</label>
//                   <Input className="bg-card border-primary/20 focus-visible:ring-primary rounded-none h-12" type="email" placeholder="john@example.com" />
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <label className="text-xs uppercase tracking-widest text-muted-foreground">Interest</label>
//                 <select className="flex h-12 w-full border border-primary/20 bg-card px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-none text-white">
//                   <option value="site-visit">Book Site Visit</option>
//                   <option value="pricing">Get Price Details</option>
//                   <option value="brochure">Download Brochure</option>
//                 </select>
//               </div>
//               <div className="space-y-2">
//                 <label className="text-xs uppercase tracking-widest text-muted-foreground">Message (Optional)</label>
//                 <Textarea className="bg-card border-primary/20 focus-visible:ring-primary rounded-none resize-none" rows={4} placeholder="Any specific requirements..." />
//               </div>
//               <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-black rounded-none h-14 text-base transition-transform hover:scale-[1.02]">
//                 Submit Enquiry
//               </Button>
//             </form>
//           </motion.div>

//         </div>
//       </div>
//     </section>
//   );
// }


import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    interest: "site-visit",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.fullName || !form.phone || !form.email) {
      return;
    }

    setSubmitting(true);

    // Simulate submission (replace this block with an actual API call,
    // e.g. fetch("/api/enquiry", { method: "POST", body: JSON.stringify(form) }))
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm({
        fullName: "",
        phone: "",
        email: "",
        interest: "site-visit",
        message: "",
      });

      // Reset back to the form after a few seconds so the user can submit again if needed
      setTimeout(() => setSubmitted(false), 4000);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 bg-card border-t border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-sans tracking-widest text-primary uppercase mb-3">Get in Touch</h2>
            <h3 className="text-3xl md:text-5xl font-serif text-white mb-6">Secure Your Plot <span className="italic text-primary">Today</span></h3>
            <p className="text-muted-foreground mb-10 text-lg font-light leading-relaxed">
              Reach out to our experts to schedule a site visit, receive the brochure, or get detailed pricing information.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-none border border-primary/30 flex items-center justify-center shrink-0 text-primary">
                  <span className="font-serif italic text-xl">📞</span>
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Phone</h4>
                  <p className="text-muted-foreground">+91 9059914445</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-none border border-primary/30 flex items-center justify-center shrink-0 text-primary">
                  <span className="font-serif italic text-xl">📧</span>
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Email</h4>
                  <p className="text-muted-foreground">info.mycityinfra@gmail.com</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-none border border-primary/30 flex items-center justify-center shrink-0 text-primary">
                  <span className="font-serif italic text-xl">📌</span>
                </div>
                <div>
                  <h4 className="text-white font-serif text-lg mb-1">Location</h4>
                  <p className="text-muted-foreground">Bahadurpet, Alair, Telangana</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-background border border-primary/20 p-8 sm:p-10"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h4 className="text-2xl font-serif text-white mb-8">Enquire Now</h4>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-muted-foreground">Full Name</label>
                      <Input
                        required
                        value={form.fullName}
                        onChange={handleChange("fullName")}
                        className="bg-card border-primary/20 focus-visible:ring-primary rounded-none h-12"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-muted-foreground">Phone Number</label>
                        <Input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={handleChange("phone")}
                          className="bg-card border-primary/20 focus-visible:ring-primary rounded-none h-12"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-muted-foreground">Email Address</label>
                        <Input
                          required
                          type="email"
                          value={form.email}
                          onChange={handleChange("email")}
                          className="bg-card border-primary/20 focus-visible:ring-primary rounded-none h-12"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-muted-foreground">Interest</label>
                      <select
                        value={form.interest}
                        onChange={handleChange("interest")}
                        className="flex h-12 w-full border border-primary/20 bg-card px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-none text-white"
                      >
                        <option value="site-visit">Book Site Visit</option>
                        <option value="pricing">Get Price Details</option>
                        <option value="brochure">Download Brochure</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-muted-foreground">Message (Optional)</label>
                      <Textarea
                        value={form.message}
                        onChange={handleChange("message")}
                        className="bg-card border-primary/20 focus-visible:ring-primary rounded-none resize-none"
                        rows={4}
                        placeholder="Any specific requirements..."
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting}
                      className="w-full bg-primary hover:bg-primary/90 text-black rounded-none h-14 text-base transition-transform hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100"
                    >
                      {submitting ? "Submitting..." : "Submit Enquiry"}
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-16 flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/40 flex items-center justify-center mb-6 text-primary">
                    <Check className="w-8 h-8 stroke-[2.5]" />
                  </div>
                  <h3 className="text-3xl font-serif text-white mb-3">Thank You!</h3>
                  <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
                    Your enquiry has been received. Our team will get back to you shortly.
                  </p>
                  <div className="mt-8 flex items-center gap-1.5 text-xs text-primary/80 border border-primary/10 bg-secondary/15 px-4 py-2">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    <span>Enquiry Confirmed</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}