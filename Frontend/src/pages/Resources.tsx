import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { Map, BookOpen, FlaskConical, ExternalLink } from "lucide-react";

const externalLinks = [
  { name: "GitHub Student Pack", url: "#", desc: "Free developer tools for students" },
  { name: "Coursera for Campus", url: "#", desc: "Supplementary online courses" },
  { name: "IEEE Xplore", url: "#", desc: "Research papers and publications" },
  { name: "Stack Overflow", url: "#", desc: "Developer community & Q&A" },
  { name: "FreeCodeCamp", url: "#", desc: "Free coding tutorials and projects" },
  { name: "Khan Academy", url: "#", desc: "Foundational math and science courses" },
];

const Resources = () => {
  return (
    <div>
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Resources</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            Access learning tools, virtual labs, and resources to support your academic journey.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <Accordion type="single" collapsible className="space-y-4" defaultValue="curriculum">
          {/* Curriculum Maps */}
          <AccordionItem value="curriculum" id="curriculum" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><Map className="w-5 h-5 text-accent" /> Curriculum Maps</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <p className="text-muted-foreground mb-6">Visual program flowcharts showing prerequisite paths and course sequences.</p>
              <div className="space-y-4">
                {["Software Development", "Data Science", "Cloud & AI", "Networking & Security"].map((prog) => (
                  <div key={prog} className="border border-border rounded-lg p-4 bg-background">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{prog}</h4>
                        <p className="text-sm text-muted-foreground">Year 1 → Year 3 progression map</p>
                      </div>
                      <div className="flex gap-3">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <span className="w-3 h-3 rounded bg-primary inline-block" /> Core
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <span className="w-3 h-3 rounded bg-accent inline-block" /> Elective
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <span className="w-3 h-3 rounded bg-secondary inline-block" /> Practicum
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-2">
                      {["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6"].map((sem, i) => (
                        <div key={sem} className="flex items-center gap-2 shrink-0">
                          <div className={`px-3 py-2 rounded text-xs font-medium text-primary-foreground ${i % 3 === 0 ? "bg-primary" : i % 3 === 1 ? "bg-accent" : "bg-secondary"}`}>
                            {sem}
                          </div>
                          {i < 5 && <span className="text-muted-foreground">→</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Virtual Labs */}
          <AccordionItem value="labs" id="labs" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><FlaskConical className="w-5 h-5 text-accent" /> Virtual Labs</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <p className="text-muted-foreground mb-4">Access our cloud-based lab environments for hands-on practice.</p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { name: "Coding Sandbox", desc: "Write and test code in 20+ languages", status: "Online" },
                  { name: "Network Simulator", desc: "Practice network configurations", status: "Online" },
                  { name: "Cloud Console", desc: "Deploy apps on virtual cloud infrastructure", status: "Online" },
                  { name: "Cybersecurity Range", desc: "Safe environment for security exercises", status: "Maintenance" },
                ].map((lab) => (
                  <div key={lab.name} className="border border-border rounded-lg p-4 bg-background flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-sm">{lab.name}</h4>
                      <p className="text-xs text-muted-foreground">{lab.desc}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${lab.status === "Online" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"}`}>
                      {lab.status}
                    </span>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Virtual Library */}
          <AccordionItem value="library" id="library" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><BookOpen className="w-5 h-5 text-accent" /> Virtual Library</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <p className="text-muted-foreground mb-4">Browse our digital collection of textbooks, journals, and research papers.</p>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { category: "Textbooks", count: "2,500+" },
                  { category: "Research Papers", count: "10,000+" },
                  { category: "Video Lectures", count: "500+" },
                  { category: "E-Journals", count: "150+" },
                  { category: "Case Studies", count: "300+" },
                  { category: "White Papers", count: "200+" },
                ].map((item) => (
                  <div key={item.category} className="border border-border rounded-lg p-4 bg-background text-center">
                    <div className="text-2xl font-display font-bold text-primary">{item.count}</div>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                ))}
              </div>
              <Button className="mt-4 bg-primary hover:bg-secondary hover:text-primary-foreground text-primary-foreground transition-colors">
                Access Library Portal
              </Button>
            </AccordionContent>
          </AccordionItem>

          {/* External Links */}
          <AccordionItem value="links" id="links" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><ExternalLink className="w-5 h-5 text-accent" /> External Links</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <div className="grid md:grid-cols-2 gap-3">
                {externalLinks.map((link) => (
                  <a key={link.name} href={link.url} className="border border-border rounded-lg p-3 bg-background hover:border-primary/40 transition-colors flex items-center gap-3 group">
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                    <div>
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{link.name}</h4>
                      <p className="text-xs text-muted-foreground">{link.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
};

export default Resources;
