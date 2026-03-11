import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CheckCircle, Target, Eye, Users } from "lucide-react";

const AboutSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">About Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
            Excellence in Financial Services
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">MSK & Associates</strong> is a Bengaluru-based Chartered Accountancy firm committed to delivering
              exceptional professional services. With a team of highly qualified CAs and CMAs, we provide
              comprehensive solutions in audit, taxation, corporate compliance, and business advisory.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We believe in creating simple and holistic solutions that address business, commercial, tax,
              and regulatory requirements while achieving commercial efficiency without compromising on
              Corporate Governance. Our client-centric approach and deep industry expertise have made us a
              trusted partner for over 100 businesses across diverse sectors.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Integrity & Transparency",
                "Client-Centric Approach",
                "Deep Industry Expertise",
                "Timely & Reliable Service",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              { icon: Target, title: "Our Mission", desc: "To provide world-class financial solutions with integrity and precision, empowering businesses to achieve sustainable growth." },
              { icon: Eye, title: "Our Vision", desc: "To be recognized as a premier Chartered Accountancy firm known for excellence, innovation, and client trust." },
              { icon: Users, title: "Our Values", desc: "Integrity, professionalism, transparency, and a relentless commitment to delivering value for every client." },
              { icon: CheckCircle, title: "Our Promise", desc: "Timely, accurate, and comprehensive financial services tailored to your unique business needs." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="bg-card p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <item.icon className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
