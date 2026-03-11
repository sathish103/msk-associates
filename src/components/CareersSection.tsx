import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { Briefcase, MapPin, Clock, Send } from "lucide-react";
import { toast } from "sonner";

const openings = [
  { title: "Audit Associate", type: "Full-time", location: "Bengaluru", experience: "0-2 years" },
  { title: "Tax Consultant", type: "Full-time", location: "Bengaluru", experience: "2-4 years" },
  { title: "Articleship Trainee", type: "Internship", location: "Bengaluru", experience: "Freshers" },
];

const CareersSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({ name: "", email: "", position: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Application submitted successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", position: "", message: "" });
  };

  return (
    <section id="careers" className="section-padding bg-muted/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Careers</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">Join Our Team</h2>
          <div className="w-16 h-1 gold-gradient mx-auto mt-4 rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            We're always looking for talented professionals who share our passion for excellence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Openings */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground font-['Playfair_Display'] mb-4">Current Openings</h3>
            {openings.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-5 rounded-xl border border-border hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-foreground">{job.title}</h4>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{job.type}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.experience}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 text-xs font-medium bg-accent/10 text-accent rounded-full">Open</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Application form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-bold text-foreground font-['Playfair_Display'] mb-4">Apply Now</h3>
            <form onSubmit={handleSubmit} className="bg-card p-6 rounded-xl border border-border space-y-4">
              <input
                type="text" placeholder="Your Name" required
                value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                type="email" placeholder="Your Email" required
                value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <select
                value={formData.position} onChange={(e) => setFormData({...formData, position: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select Position</option>
                {openings.map((j) => <option key={j.title} value={j.title}>{j.title}</option>)}
              </select>
              <textarea
                placeholder="Tell us about yourself..." rows={4}
                value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
              <button type="submit" className="w-full py-3 gold-gradient text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Submit Application
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
