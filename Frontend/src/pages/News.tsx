import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Megaphone, TrendingUp, Trophy } from "lucide-react";

const announcements = [
  { date: "Feb 15, 2026", title: "Spring Semester Registration Now Open", content: "Register for Spring 2026 classes. Early registration discounts available until March 1." },
  { date: "Feb 10, 2026", title: "New Cloud Computing Lab Opening", content: "Our state-of-the-art cloud computing lab is launching on March 5. All students are welcome to attend the ribbon-cutting ceremony." },
  { date: "Feb 5, 2026", title: "Annual Hackathon 2026", content: "Join our 48-hour hackathon on April 12-14. Cash prizes and internship opportunities for winners." },
  { date: "Jan 28, 2026", title: "Guest Lecture Series: AI in Healthcare", content: "Dr. Emily Watson from MedTech Inc. will present on AI applications in healthcare, Feb 20 at 2PM." },
];

const trends = [
  { title: "The Rise of Edge Computing", summary: "Edge computing is reshaping how data is processed, bringing computation closer to data sources for faster, more efficient processing.", date: "Feb 2026" },
  { title: "AI-Driven Cybersecurity", summary: "Artificial intelligence is becoming essential in detecting and responding to cyber threats in real-time.", date: "Feb 2026" },
  { title: "Low-Code/No-Code Revolution", summary: "The democratization of software development continues as low-code platforms mature and gain enterprise adoption.", date: "Jan 2026" },
  { title: "Quantum Computing Progress", summary: "Major breakthroughs in quantum error correction bring practical quantum computing closer to reality.", date: "Jan 2026" },
];

const alumni = [
  { name: "Jessica Mthembu", year: "Class of 2023", role: "Data Engineer at CloudNine Solutions", quote: "ICT College gave me the foundation and confidence to pursue my dream career in data engineering." },
  { name: "Raj Patel", year: "Class of 2022", role: "Cybersecurity Analyst at SecureNet", quote: "The hands-on lab experience was invaluable. I was job-ready from day one." },
  { name: "Amara Osei", year: "Class of 2024", role: "Full-Stack Developer at TechCorp", quote: "The industry partnerships opened doors I never knew existed. My internship led directly to a full-time role." },
  { name: "Lucas Chen", year: "Class of 2023", role: "Founder, AutoFlow AI", quote: "The RPA program inspired me to start my own automation company. Best decision I ever made." },
];

const News = () => {
  return (
    <div>
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">News & Updates</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            Stay informed about campus events, industry trends, and alumni achievements.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <Accordion type="single" collapsible className="space-y-4" defaultValue="announcements">
          {/* Announcements */}
          <AccordionItem value="announcements" id="announcements" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><Megaphone className="w-5 h-5 text-accent" /> Announcements</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <div className="space-y-4">
                {announcements.map((a, i) => (
                  <div key={i} className="border-b border-border pb-4 last:border-0 last:pb-0">
                    <span className="text-xs text-accent font-medium">{a.date}</span>
                    <h4 className="font-semibold mt-1">{a.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{a.content}</p>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Industry Trends */}
          <AccordionItem value="trends" id="trends" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><TrendingUp className="w-5 h-5 text-accent" /> Industry Trends</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <div className="grid md:grid-cols-2 gap-4">
                {trends.map((t, i) => (
                  <div key={i} className="border border-border rounded-lg p-4 bg-background">
                    <span className="text-xs text-accent font-medium">{t.date}</span>
                    <h4 className="font-semibold mt-1">{t.title}</h4>
                    <p className="text-sm text-muted-foreground mt-2">{t.summary}</p>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Alumni Stories */}
          <AccordionItem value="alumni" id="alumni" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><Trophy className="w-5 h-5 text-accent" /> Alumni Success Stories</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <div className="grid md:grid-cols-2 gap-4">
                {alumni.map((a, i) => (
                  <div key={i} className="border border-border rounded-lg p-4 bg-background">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <span className="font-display font-bold text-primary text-sm">{a.name.split(" ").map(n => n[0]).join("")}</span>
                    </div>
                    <h4 className="font-semibold">{a.name}</h4>
                    <p className="text-xs text-accent">{a.role}</p>
                    <p className="text-xs text-muted-foreground">{a.year}</p>
                    <p className="text-sm text-muted-foreground mt-2 italic">"{a.quote}"</p>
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

export default News;
