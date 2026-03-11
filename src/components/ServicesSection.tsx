import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { FileCheck, Calculator, Building2, Briefcase, ChevronDown, ChevronUp } from "lucide-react";

const services = [
  {
    icon: FileCheck,
    title: "Audit & Assurance",
    description: "Comprehensive audit services ensuring compliance and transparency across all financial operations.",
    items: [
      "Statutory Audit – IGAAP (AS) and Indian Accounting Standards (INDAS)",
      "Internal Audit",
      "Independent Financial Statement Audits",
      "IFRS / US GAAP Conversions",
      "Certification of Accounts under US GAAP, IFRS, Other International GAAPs",
      "Accounting Certification under various governing statutes",
    ],
  },
  {
    icon: Calculator,
    title: "Taxation",
    description: "Expert guidance on direct and indirect taxation, ensuring optimal tax planning and compliance.",
    items: [
      "Direct & Indirect taxation compliance & advisory (Income Tax, GST and TDS filings)",
      "Tax litigations (Appeals and representations)",
      "International taxation advisory including Transfer Pricing",
      "Preparation of Master file, Local file and Country-by-Country reporting",
    ],
  },
  {
    icon: Building2,
    title: "Corporate & Secretarial Works",
    description: "End-to-end corporate compliance and secretarial services for entities of all sizes.",
    items: [
      "Annual filings for corporate entities including Companies and LLP's",
      "Charge creations, Annual KYC Update",
      "Filings for change in share capital and directors of the entities",
      "Other Corporate filings required under Companies Act",
    ],
  },
  {
    icon: Briefcase,
    title: "Traditional CA Services",
    description: "Foundational accounting and certification services for businesses across sectors.",
    items: [
      "Accounting and book-keeping",
      "Certificates (as per RBI, FEMA and SEBI regulations)",
      "End-to-End business & finance services for corporate and non-corporate entities (PAN, GST, IEC registrations)",
    ],
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
    >
      <div className="p-6 md:p-8">
        <div className="w-14 h-14 rounded-xl navy-gradient flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
          <service.icon className="w-7 h-7 text-primary-foreground" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-3 font-['Playfair_Display']">{service.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-sm font-medium text-primary hover:text-accent transition-colors"
        >
          {expanded ? "Show Less" : "View Details"}
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {expanded && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 space-y-2"
          >
            {service.items.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                {item}
              </li>
            ))}
          </motion.ul>
        )}
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="section-padding bg-muted/50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
            Comprehensive Financial Solutions
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto mt-4 rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            From audit and taxation to corporate compliance and business advisory, we deliver end-to-end
            financial services tailored to your needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
