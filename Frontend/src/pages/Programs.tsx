import { useLocation } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Code, BarChart3, Cloud, Shield } from "lucide-react";

interface ProgramSection {
  title: string;
  items?: string[];
  outcomes?: string | string[];
  duration?: string;
  focus?: string;
}

interface Program {
  id: string;
  icon: any;
  title: string;
  desc: string;
  modules?: string[];
  sections?: ProgramSection[];
  duration?: string | string[];
  durationTitle?: string;
  career?: string;
  overallImpact?: string[];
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
        outcomes: `Secondary Schools (Skill Development Stage)

Form 1–2 Outcomes
•    Foundational Digital Literacy: Students gain confidence in basic programming (Python, Java), robotics, and introductory AI concepts.
•    Applied Problem-Solving: Students complete small projects addressing local challenges (e.g., agriculture monitoring apps, e-learning tools).
•    Cyber Awareness: Students demonstrate safe online practices and basic cybersecurity knowledge.

Result: Early exposure creates curiosity and builds a strong foundation for advanced ICT learning.

Form 3–4 Outcomes
•    Intermediate Coding Skills: Students can design functional applications and simple AI models.
•    Collaborative Projects: Teams develop solutions for community needs, fostering teamwork and innovation.
•    Digital Citizenship: Students understand ethical use of technology, data privacy, and responsible digital behavior.

Result: Learners transition from basic literacy to practical application, preparing them for advanced coursework.

Form 5–6 Outcomes
•    Advanced Technical Proficiency: Students master programming frameworks, robotics systems, and AI applications.
•    Pre-Professional Readiness: Students complete capstone projects simulating industry challenges.
•    Career Pathway Awareness: Exposure to ICT career options, entrepreneurship, and innovation hubs.

Result: Graduates leave secondary school with employable digital skills and readiness for higher education or entry-level tech jobs.`
      }
    ],
    duration: `Three delivery approaches:
1. Curriculum-Integrated Model
•    Delivered during ICT periods
2. Extra-Curricular Model
•    After-school sessions
•    Recommended pilot approach
3. Holiday Programme Model
•    Intensive training sessions`,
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
    sections: [
      {
        title: "1. Digital Literacy & Productivity Tools",
        duration: "4–6 weeks (short course)",
        focus: "Microsoft Office 365, Google Workspace, collaboration platforms (Teams, Slack, Trello).",
        outcomes: [
          "Employees master digital collaboration tools.",
          "Improved efficiency in communication, project management, and reporting."
        ]
      },
      {
        title: "2. Programming & Automation (Upskilling Track)",
        duration: "8–12 weeks (part-time)",
        focus: "Python, JavaScript, and RPA (UiPath, Power Automate).",
        outcomes: [
          "Staff can automate repetitive tasks, reducing manual workload.",
          "Increased productivity through custom scripts and workflow automation."
        ]
      },
      {
        title: "3. AI Fundamentals & Applied AI",
        duration: "12–16 weeks (modular training)",
        focus: "Machine learning basics, AI tools (ChatGPT, Copilot, TensorFlow), data-driven decision-making.",
        outcomes: [
          "Workforce gains AI literacy and confidence in applying AI tools.",
          "Improved efficiency in data analysis, customer service, and predictive modelling."
        ]
      },
      {
        title: "4. Data Science & Analytics",
        duration: "16–20 weeks (certificate programme)",
        focus: "Data visualization (Power BI, Tableau), SQL, predictive analytics.",
        outcomes: [
          "Employees can interpret and present data for strategic decisions.",
          "Enhanced productivity through evidence-based planning and reporting."
        ]
      },
      {
        title: "5. Cybersecurity & Digital Safety",
        duration: "6–8 weeks (short course)",
        focus: "Cyber hygiene, threat detection, compliance, secure digital practices.",
        outcomes: [
          "Workforce reduces risks of cyberattacks and data breaches.",
          "Improved trust and resilience in digital operations."
        ]
      },
      {
        title: "6. Cloud Computing & Digital Infrastructure",
        duration: "12–16 weeks (certificate programme)",
        focus: "AWS, Azure, Google Cloud, cloud migration strategies.",
        outcomes: [
          "Staff can deploy and manage cloud-based solutions.",
          "Increased scalability, efficiency, and cost-effectiveness in operations."
        ]
      },
      {
        title: "7. Innovation & Digital Entrepreneurship",
        duration: "8–12 weeks (incubator-style training)",
        focus: "Startup incubation, digital product development, design thinking.",
        outcomes: [
          "Employees develop entrepreneurial mindsets.",
          "New digital solutions and products emerge, boosting organizational innovation."
        ]
      }
    ],
    overallImpact: [
      "Builds a future-ready workforce aligned with Vision 2030.",
      "Enhances productivity and efficiency across industries.",
      "Reduces reliance on external expertise by creating local digital talent pools.",
      "Strengthens Zimbabwe’s position in the global digital economy."
    ]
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
                    <h4 className="font-semibold text-sm mb-4 flex items-center gap-2">
                      📌 Key Programs:
                    </h4>
                    {p.sections.map((section, idx) => (
                      <div key={idx} className="space-y-3">
                        <h5 className="font-bold text-base text-primary">{section.title}</h5>
                        
                        {section.duration && (
                          <div className="text-sm font-semibold text-primary">
                            Duration: <span className="text-muted-foreground font-normal italic">{section.duration}</span>
                          </div>
                        )}
                        
                        {section.focus && (
                          <div className="text-sm font-semibold text-primary">
                            Focus: <span className="text-muted-foreground font-normal">{section.focus}</span>
                          </div>
                        )}

                        {section.items && section.items.length > 0 && (
                          <ul className="grid md:grid-cols-2 gap-2">
                            {section.items.map((item) => (
                              <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.outcomes && (
                          <div className="pt-1">
                            <span className="font-semibold text-sm block mb-1">Outcomes:</span>
                            {Array.isArray(section.outcomes) ? (
                              <ul className="space-y-1">
                                {section.outcomes.map((outcome, i) => (
                                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                    {outcome}
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-sm text-muted-foreground italic whitespace-pre-line">{section.outcomes}</p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                      📌 Key Programs:
                    </h4>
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

                {p.overallImpact && (
                  <div className="pt-6 border-t border-border/50">
                    <h4 className="font-bold text-base text-primary mb-3 flex items-center gap-2">
                      🌎 Overall Impact
                    </h4>
                    <ul className="space-y-2">
                      {p.overallImpact.map((impact, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                          {impact}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {p.duration && (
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
                        <span className="text-muted-foreground whitespace-pre-line block mt-1">{p.duration}</span>
                      )}
                    </div>
                    <div>
                      <span className="font-semibold block mb-1">Outcomes:</span>
                      <span className="text-muted-foreground">{p.career || p.sections?.[0]?.outcomes}</span>
                    </div>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
};

export default Programs;
