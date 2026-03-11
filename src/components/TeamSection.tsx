import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Linkedin, Mail } from "lucide-react";

const team = [
  {
    name: "CA Madhu Sudhan Reddy B",
    qualifications: "ACA., CMA., B.Com",
    role: "Founding Partner",
    image: "/placeholder.svg", // 🔴 REPLACE: Place real photo at public/team-madhu.jpg and change to "/team-madhu.jpg"
    bio: `Madhu Sudhan Reddy is a member of the Institute of Chartered Accountants of India and the Institute of Cost Accountants of India with over 6 years of experience in Audit and Assurance services, taxes and corporate financing with diverse experience spanning across the financial services (Banks, NBFC's, Insurance sector, Private equity funds and Asset management companies), real estate, manufacturing, food & beverages, and other service industries.

Passionate about creating simple and holistic solutions addressing business, commercial, tax and regulatory requirements. He is known for achieving commercial efficiency without compromising Corporate Governance.

He has vast knowledge and experience in Assurance, Direct & Indirect taxes including litigations and international tax advisory, Fund Raise support (debt/equity), Corporate Filings along with Business Advisory. He holds the 29th All India Rank in CMA final examinations and a bachelor's degree in commerce.`,
  },
  {
    name: "CA Naveen JV",
    qualifications: "ACA., B.Com",
    role: "Partner",
    image: "/placeholder.svg", // 🔴 REPLACE: Place real photo at public/team-naveen.jpg and change to "/team-naveen.jpg"
    bio: `A Qualified Chartered Accountant with three years of diverse work experience across the trading, manufacturing, and service industries along with food and beverages industries in a position of controllership auditor and management auditor.

He also has working experience and deep knowledge of due diligence audits of Indian startups while working with reputed consulting firms in Bengaluru. His professional experience equipped him with a deep understanding of financial principles, business operations, internal controls, and management best practices, particularly within the food and beverage industry.

He is passionate about leveraging his skills to contribute to the growth and success of businesses.`,
  },
];

const TeamSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="team" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Team</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3">
            Meet Our Experts
          </h2>
          <div className="w-16 h-1 gold-gradient mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6 md:p-8">
                <div className="flex items-start gap-5 mb-6">
                  {/* 🔴 REPLACE placeholder with real photo */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 navy-gradient flex items-center justify-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground font-['Playfair_Display']">{member.name}</h3>
                    <p className="text-accent font-medium text-sm">{member.qualifications}</p>
                    <p className="text-muted-foreground text-sm mt-1">{member.role}</p>
                    <div className="flex gap-2 mt-3">
                      <a href="#" className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a href="#" className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {member.bio}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
