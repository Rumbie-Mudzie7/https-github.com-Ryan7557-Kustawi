import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Users, Handshake, Target, Eye, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const faculty = [
  { name: "Shelter Matsa", role: "Faculty", expertise: "" },
  { name: "Rumbidzayi Mudziviri", role: "Faculty", expertise: "" },
  { name: "Tendai Nyandoro", role: "Faculty", expertise: "" },
  { name: "Ryan Muendesi", role: "Faculty", expertise: "" },
  { name: "Tanaka Matsa", role: "Faculty", expertise: "" },
  { name: "Precious Omogiate", role: "Faculty", expertise: "" },
];

const partners = [
  { name: "TechCorp Global", type: "Internship Partner" },
  { name: "CloudNine Solutions", type: "Curriculum Advisor" },
  { name: "DataVault Inc.", type: "Research Partner" },
  { name: "SecureNet Systems", type: "Certification Partner" },
  { name: "AI Innovations Ltd.", type: "Industry Sponsor" },
  { name: "DevForge Studios", type: "Hackathon Partner" },
];

const coreValues = [
  { label: "Excellence in Education", icon: "🎓" },
  { label: "Innovation & Creativity", icon: "💡" },
  { label: "Industry Relevance", icon: "🏭" },
  { label: "Inclusivity & Diversity", icon: "🤝" },
  { label: "Ethical Leadership", icon: "⚖️" },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const About = () => {
  return (
    <div className="bg-white">
      {/* ── Page Header ── */}
      <section className="bg-primary py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block mb-4 px-3 py-1 rounded-full bg-secondary/20 border border-secondary/30 text-white/90 text-xs font-semibold uppercase tracking-widest">
              About KIT
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Empowering Africa's Digital Future
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto font-body text-lg leading-relaxed">
              Building skills, enabling innovation, and preparing learners for a technology-driven world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section id="mission" className="py-20 bg-white border-b border-border scroll-mt-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
              <Target className="w-4 h-4" />
              Our Purpose
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Mission &amp; Vision
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Mission */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={sectionVariants}
              className="bg-card border border-border rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground">Our Mission</h3>
              </div>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                Kustawi Institute of Technology is committed to delivering industry-aligned, high-quality training from primary to tertiary level, providing the following:
              </p>
              <ul className="space-y-3">
                {[
                  "Bridging the digital divide through accessible, high-quality training in Software Development, Data Science, RPA, AI, and Cybersecurity.",
                  "Creating pathways to employment, entrepreneurship, and work-integrated learning through strategic industry partnerships.",
                  "Promoting gender equity, digital inclusion, and socio-economic transformation in Zimbabwe.",
                  "Providing holistic learner support that enables academic success, personal growth, and long-term career advancement.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground font-body leading-relaxed">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{ ...sectionVariants, show: { ...sectionVariants.show, transition: { duration: 0.6, ease: "easeOut", delay: 0.15 } } }}
              className="bg-primary rounded-2xl p-8 text-white"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">Our Vision</h3>
              </div>
              <p className="text-white/80 font-body leading-relaxed text-lg">
                To become a leading African institute of technology that transforms lives through inclusive, future-focused digital education, empowering youth and communities to drive innovation, economic growth, and global competitiveness.
              </p>
            </motion.div>
          </div>

          {/* Core Values */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={sectionVariants}
          >
            <h3 className="font-display font-bold text-xl text-foreground mb-6 text-center">Core Values</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {coreValues.map((v) => (
                <div
                  key={v.label}
                  className="bg-card border border-border rounded-2xl p-4 text-center hover:border-secondary/40 hover:shadow-sm transition-all duration-200"
                >
                  <span className="text-2xl mb-2 block">{v.icon}</span>
                  <span className="text-sm font-semibold text-foreground font-body leading-tight block">{v.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Faculty Profiles ── */}
      <section id="faculty" className="py-20 bg-card/40 border-b border-border scroll-mt-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
              <Users className="w-4 h-4" />
              The Team
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Faculty Profiles</h2>
            <p className="text-muted-foreground mt-3 font-body max-w-xl mx-auto">
              Our faculty combine deep technical expertise with a passion for accessible, practical education.
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
          >
            {faculty.map((f) => (
              <motion.div
                key={f.name}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
                className="bg-white border border-border rounded-2xl p-6 flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <span className="font-display font-bold text-primary text-lg">
                    {f.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground">{f.name}</h4>
                  <p className="text-sm text-secondary font-medium font-body">{f.role}</p>
                  {f.expertise && <p className="text-xs text-muted-foreground mt-0.5 font-body">{f.expertise}</p>}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Industry Partnerships ── */}
      <section id="partnerships" className="py-20 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 text-secondary font-semibold text-sm uppercase tracking-widest mb-3">
              <Handshake className="w-4 h-4" />
              Ecosystem
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Industry Partnerships</h2>
            <p className="text-muted-foreground mt-3 font-body max-w-xl mx-auto">
              We collaborate with leading technology companies to ensure our curriculum stays current and our students have access to real-world opportunities.
            </p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
          >
            {partners.map((p) => (
              <motion.div
                key={p.name}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
                className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 hover:border-secondary/40 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                  <Handshake className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-foreground font-body">{p.name}</h4>
                  <p className="text-xs text-muted-foreground font-body">{p.type}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
