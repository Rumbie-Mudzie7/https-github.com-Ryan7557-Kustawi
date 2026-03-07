import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Users, Handshake, Target } from "lucide-react";

const faculty = [
  { name: "Dr. Sarah Chen", role: "Dean of Computer Science", expertise: "Artificial Intelligence & Machine Learning" },
  { name: "Prof. James Okafor", role: "Head of Networking", expertise: "Cybersecurity & Network Architecture" },
  { name: "Dr. Maria Santos", role: "Data Science Lead", expertise: "Big Data Analytics & Statistical Modeling" },
  { name: "Prof. David Kim", role: "Software Engineering", expertise: "Full-Stack Development & DevOps" },
  { name: "Dr. Aisha Patel", role: "Cloud Computing", expertise: "AWS, Azure & Cloud Architecture" },
  { name: "Prof. Michael Brown", role: "RPA & Automation", expertise: "Process Automation & AI Integration" },
];

const partners = [
  { name: "TechCorp Global", type: "Internship Partner" },
  { name: "CloudNine Solutions", type: "Curriculum Advisor" },
  { name: "DataVault Inc.", type: "Research Partner" },
  { name: "SecureNet Systems", type: "Certification Partner" },
  { name: "AI Innovations Ltd.", type: "Industry Sponsor" },
  { name: "DevForge Studios", type: "Hackathon Partner" },
];

const About = () => {
  return (
    <div>
      {/* Header */}
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">About Us</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            ICT College is a leading institution dedicated to producing world-class technology professionals.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <Accordion type="single" collapsible className="space-y-4" defaultValue="mission">
          {/* Mission & Vision */}
          <AccordionItem value="mission" id="mission" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><Target className="w-5 h-5 text-accent" /> Mission & Vision</span>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed space-y-6 pb-6 pt-2">
              <div className="border-b pb-6">
                <h3 className="font-display font-bold text-foreground text-2xl mb-4">Kustawi Institute of Technology</h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-display font-semibold text-primary text-xl mb-2">Vision Statement</h4>
                    <p className="text-lg">To become a leading digital skills institution in South Africa, transforming underserved communities into hubs of innovation, employment, and inclusive economic participation through accredited, future-focused technology education.</p>
                  </div>

                  <div className="pt-4">
                    <h4 className="font-display font-semibold text-primary text-xl mb-2">Mission Statement</h4>
                    <p className="mb-4 font-medium italic">Kustawi Institute of Technology exists to empower women and youth from marginalized communities by:</p>
                    <ul className="list-disc list-inside space-y-3 marker:text-accent">
                      <li>Delivering QCTO-accredited, industry-aligned IT qualifications at NQF Level 5 - 6.</li>
                      <li>Bridging the digital divide through accessible, high-quality training in Software Development, Data Science, and Robotic Process Automation, AI, Cybersecurity as the industry demands.</li>
                      <li>Creating pathways to sustainable employment, entrepreneurship, and work-integrated learning through strategic industry partnerships.</li>
                      <li>Promoting gender equity, digital inclusion, and socio-economic transformation in South Africa.</li>
                      <li>Providing holistic learner support that enables academic success, personal growth, and long-term career advancement.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-2">Core Values</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Excellence in Education</li>
                  <li>Innovation & Creativity</li>
                  <li>Industry Relevance</li>
                  <li>Inclusivity & Diversity</li>
                  <li>Ethical Leadership</li>
                </ul>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Faculty Profiles */}
          <AccordionItem value="faculty" id="faculty" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><Users className="w-5 h-5 text-accent" /> Faculty Profiles</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <div className="grid md:grid-cols-2 gap-4">
                {faculty.map((f) => (
                  <div key={f.name} className="border border-border rounded-lg p-4 bg-background">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <span className="font-display font-bold text-primary">{f.name.split(" ").map(n => n[0]).join("").slice(0, 2)}</span>
                    </div>
                    <h4 className="font-display font-semibold">{f.name}</h4>
                    <p className="text-sm text-accent font-medium">{f.role}</p>
                    <p className="text-sm text-muted-foreground mt-1">{f.expertise}</p>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Industry Partnerships */}
          <AccordionItem value="partnerships" id="partnerships" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><Handshake className="w-5 h-5 text-accent" /> Industry Partnerships</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <p className="text-muted-foreground mb-4">We collaborate with leading technology companies to ensure our curriculum stays relevant and our students have access to real-world opportunities.</p>
              <div className="grid md:grid-cols-3 gap-4">
                {partners.map((p) => (
                  <div key={p.name} className="border border-border rounded-lg p-4 bg-background text-center">
                    <div className="w-10 h-10 rounded bg-secondary/10 mx-auto mb-2 flex items-center justify-center">
                      <Handshake className="w-5 h-5 text-secondary" />
                    </div>
                    <h4 className="font-semibold text-sm">{p.name}</h4>
                    <p className="text-xs text-muted-foreground">{p.type}</p>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
};

export default About;
