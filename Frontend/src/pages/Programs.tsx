import { useLocation } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Code, BarChart3, Cloud, Shield } from "lucide-react";

interface ProgramSection {
  title: string;
  items: string[];
  outcomes?: string;
}

interface Program {
  id: string;
  icon: any;
  title: string;
  desc: string;
  modules?: string[];
  sections?: ProgramSection[];
  duration: string | string[];
  durationTitle?: string;
  career?: string;
}

const programs: Program[] = [
  {
    id: "software",
    icon: Code,
    title: "Youth Development",
    desc: "Modern frameworks with a scalable training programme providing affordable software development and digital skills training to youth.",
    modules: ["Programming and Coding – Software Developer", "Web/Mobile development", "Data science", "AI and Machine Learning", "Cloud computing", "Robotics Automation Processing", "Cybersecurity"],
    duration: ["Short courses: 3 – 6 Months", "Long Term Courses: 12 – 18 Months"],
    career: "Employable digital skills, Industry readiness, freelancing and entrepreneurship pathways",
  },
  {
    id: "datascience",
    icon: BarChart3,
    title: "Student Development Programme (Core Focus)",
    desc: "Curriculum-integrated ICT and AI learning (Progressive learning from primary to secondary)",
    sections: [
      {
        title: "Primary Level",
        items: ["Basic digital literacy", "Introduction to computers", "Digital creativity and safe usage"],
        outcomes: "Understanding simple systems, recognizing patterns and repetition, starting logical decision thinking, thinking step-by-step to solve problems, understanding basic \"algorithms\" without coding and to begin using data in simple ways, and see how AI relates to real life"
      },
      {
        title: "Secondary Level",
        items: ["Productivity tools (Word, Excel, PowerPoint)", "Coding and computational thinking", "Data handling and research skills", "Cybersecurity and digital citizenship", "Introduction to Artificial Intelligence"],
        outcomes: "Advanced digital skills, coding proficiency, data literacy, cybersecurity awareness, AI fundamentals"
      }
    ],
    duration: [
      "Curriculum-Integrated Model (Delivered during ICT periods)",
      "Extra-Curricular Model (After-school sessions, recommended pilot approach)",
      "Holiday Programme Model (Intensive training sessions)"
    ],
    durationTitle: "Durations (Primary and Secondary):"
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Train-The-Trainer Programme",
    desc: "Building a national pool of certified ICT and AI educators.",
    sections: [
      {
        title: "Training Areas:",
        items: ["ICT facilitation", "AI fundamentals", "Classroom management", "Digital safety"]
      },
      {
        title: "Certification:",
        items: ["Competency-based assessments", "Ministry-aligned certification"]
      }
    ],
    duration: "3-6 Months",
    career: "Certified ICT/AI Educator, Training Coordinator, Curriculum Specialist",
  },
  {
    id: "networking",
    icon: Shield,
    title: "Digital Workforce Empowerment Programme",
    desc: "Digital upskilling and using new technologies to improve efficiency and output.",
    modules: ["Introduction to productivity tools", "AI and Automation", "Data and analytical skills", "Digital collaboration tools", "Online security and privacy"],
    duration: "Short courses: 3 – 6 Months",
    career: "Improved workplace efficiency, digital leadership, advanced professional output",
  },
];

const Programs = () => {
  const { hash } = useLocation();
  const defaultTab = hash ? hash.replace("#", "") : undefined;

  return (
    <div>
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Programs</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            Integrated ICT & Artificial Intelligence Capacity-Building Programmes
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <Accordion
          key={defaultTab}
          type="single"
          collapsible
          className="space-y-4"
          defaultValue={defaultTab}
        >
          {programs.map((p) => (
            <AccordionItem key={p.id} value={p.id} id={p.id} className="border border-border rounded-lg px-6 bg-card hover:border-secondary hover:bg-secondary/10 transition-all">
              <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline group-hover:text-secondary">
                <span className="flex items-center gap-3">
                  <p.icon className="w-5 h-5 text-accent group-hover:text-secondary transition-colors" />
                  {p.title}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 space-y-4">
                <p className="text-muted-foreground">{p.desc}</p>
                
                {p.sections ? (
                  <div className="space-y-6">
                    <h4 className="font-semibold text-sm mb-4">Key Programs:</h4>
                    {p.sections.map((section, idx) => (
                      <div key={idx} className="space-y-3">
                        <h5 className="font-bold text-base text-primary">{section.title}</h5>
                        <ul className="grid md:grid-cols-2 gap-2">
                          {section.items.map((item) => (
                            <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                        {section.outcomes && (
                          <div className="pt-1">
                            <span className="font-semibold text-sm block mb-1">Outcomes:</span>
                            <p className="text-sm text-muted-foreground italic">{section.outcomes}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Key Programs:</h4>
                    <ul className="grid md:grid-cols-2 gap-1">
                      {p.modules?.map((m) => (
                        <li key={m} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-4 text-sm pt-4 border-t border-border/50">
                  <div>
                    <span className="font-semibold block mb-1">{p.durationTitle || "Duration:"}</span>
                    {Array.isArray(p.duration) ? (
                      <ul className="text-muted-foreground space-y-1">
                        {p.duration.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-muted-foreground ml-1">{p.duration}</span>
                    )}
                  </div>
                  <div>
                    <span className="font-semibold block mb-1">Outcomes:</span>
                    <span className="text-muted-foreground">{p.career || p.sections?.[0]?.outcomes}</span>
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
