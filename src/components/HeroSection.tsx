import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { ArrowRight, Shield, TrendingUp, Award } from "lucide-react";

const Counter = ({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold font-['Playfair_Display'] text-primary-foreground">
        {count}{suffix}
      </div>
      <div className="text-xs md:text-sm text-primary-foreground/70 mt-1">{label}</div>
    </div>
  );
};

const HeroSection = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 navy-gradient" />
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              Trusted by 100+ Businesses
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Your Trusted Partner in{" "}
              <span className="text-accent">Financial Excellence</span>
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/80 mb-8 max-w-lg leading-relaxed">
              MSK & Associates delivers comprehensive Chartered Accountancy services with integrity, 
              precision, and a commitment to helping businesses thrive.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-6 py-3 gold-gradient text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-lg"
              >
                Schedule Consultation <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary-foreground/30 text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/10 transition-colors"
              >
                Our Services
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {[
              { icon: Shield, title: "Compliance", desc: "100% statutory compliance" },
              { icon: TrendingUp, title: "Growth", desc: "Strategic financial planning" },
              { icon: Award, title: "Expertise", desc: "6+ years of experience" },
              { icon: ArrowRight, title: "Advisory", desc: "End-to-end business support" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-5 border border-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors"
              >
                <item.icon className="w-8 h-8 text-accent mb-3" />
                <h3 className="text-primary-foreground font-semibold text-sm">{item.title}</h3>
                <p className="text-primary-foreground/60 text-xs mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Counters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 p-6 md:p-8 bg-primary-foreground/5 backdrop-blur-sm rounded-2xl border border-primary-foreground/10"
        >
          <Counter end={100} suffix="+" label="Happy Clients" />
          <Counter end={6} suffix="+" label="Years Experience" />
          <Counter end={500} suffix="+" label="Projects Completed" />
          <Counter end={15} suffix="+" label="Expert Advisors" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
