import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Code, BarChart3, Bot, Cloud, Shield, Award } from "lucide-react";

const programs = [
  {
    id: "software",
    icon: Code,
    title: "Software Development",
    desc: "Master modern software engineering from front-end to back-end.",
    modules: ["Web Development (React, Angular, Vue)", "Mobile App Development", "Database Design & Management", "Software Architecture & Design Patterns", "DevOps & CI/CD Pipelines", "Agile Project Management"],
    duration: "3 Years (Diploma) / 4 Years (Degree)",
    career: "Full-Stack Developer, Software Engineer, Mobile Developer, DevOps Engineer",
  },
  {
    id: "datascience",
    icon: BarChart3,
    title: "Data Science",
    desc: "Transform raw data into actionable insights using cutting-edge tools.",
    modules: ["Python for Data Science", "Statistical Analysis & Probability", "Machine Learning Algorithms", "Data Visualization (Tableau, Power BI)", "Big Data Technologies (Hadoop, Spark)", "Natural Language Processing"],
    duration: "3 Years (Diploma) / 4 Years (Degree)",
    career: "Data Scientist, Data Analyst, ML Engineer, BI Analyst",
  },
  {
    id: "rpa",
    icon: Bot,
    title: "RPA & Automation",
    desc: "Automate business processes and drive operational efficiency.",
    modules: ["Introduction to RPA (UiPath, Blue Prism)", "Process Analysis & Optimization", "Bot Development & Deployment", "Intelligent Automation with AI", "Workflow Orchestration", "Enterprise Automation Strategy"],
    duration: "2 Years (Diploma)",
    career: "RPA Developer, Automation Consultant, Process Analyst",
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud & AI",
    desc: "Build and deploy scalable cloud solutions with AI integration.",
    modules: ["Cloud Fundamentals (AWS, Azure, GCP)", "Cloud Architecture & Design", "Containerization (Docker, Kubernetes)", "AI & Deep Learning Frameworks", "Serverless Computing", "Cloud Security & Compliance"],
    duration: "3 Years (Diploma) / 4 Years (Degree)",
    career: "Cloud Architect, AI Engineer, Solutions Architect",
  },
  {
    id: "networking",
    icon: Shield,
    title: "Networking & Security",
    desc: "Protect digital infrastructure and secure enterprise networks.",
    modules: ["Network Fundamentals & Protocols", "Cybersecurity Principles", "Ethical Hacking & Penetration Testing", "Firewall & Intrusion Detection", "Digital Forensics", "Security Compliance & Governance"],
    duration: "3 Years (Diploma) / 4 Years (Degree)",
    career: "Network Engineer, Security Analyst, Penetration Tester, SOC Analyst",
  },
  {
    id: "certifications",
    icon: Award,
    title: "Certification Pathways",
    desc: "Earn globally recognized industry certifications.",
    modules: ["CompTIA A+, Network+, Security+", "AWS Solutions Architect", "Microsoft Azure Fundamentals", "Cisco CCNA & CCNP", "Google Cloud Professional", "Certified Ethical Hacker (CEH)"],
    duration: "3-6 Months per Certification",
    career: "Enhanced career prospects across all ICT roles",
  },
];

const Programs = () => {
  return (
    <div>
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Programs</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            Industry-aligned programs designed to prepare you for a successful career in technology.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <Accordion type="single" collapsible className="space-y-4">
          {programs.map((p) => (
            <AccordionItem key={p.id} value={p.id} id={p.id} className="border border-border rounded-lg px-6 bg-card">
              <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
                <span className="flex items-center gap-3">
                  <p.icon className="w-5 h-5 text-accent" />
                  {p.title}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 space-y-4">
                <p className="text-muted-foreground">{p.desc}</p>
                <div>
                  <h4 className="font-semibold text-sm mb-2">Key Modules:</h4>
                  <ul className="grid md:grid-cols-2 gap-1">
                    {p.modules.map((m) => (
                      <li key={m} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <span className="font-semibold">Duration:</span>
                    <span className="text-muted-foreground ml-1">{p.duration}</span>
                  </div>
                  <div>
                    <span className="font-semibold">Career Paths:</span>
                    <span className="text-muted-foreground ml-1">{p.career}</span>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
};

export default Programs;
