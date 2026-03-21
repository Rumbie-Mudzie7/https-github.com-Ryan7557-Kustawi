import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartSimple, faMicrochip, faChartLine, faSchool } from "@fortawesome/free-solid-svg-icons";

const stats = [
  { icon: faChartSimple, label: "The world of work is changing rapidly", value: "Growth" },
  { icon: faMicrochip, label: "Technology and AI are no longer optional skills", value: "Technology" },
  { icon: faChartLine, label: "Early exposure builds confidence and adaptability", value: "Confidence" },
  { icon: faSchool, label: "Schools play a critical role in future readiness", value: "Education" },
];

const programs = [
  { title: "Youth Development", desc: "Modern frameworks with a scalable training programme providing affordable software development and digital skills training to youth.", path: "/programs#software" },
  { title: "Student Development Programme (Core Focus)", desc: "Curriculum-integrated ICT and AI learning (Progressive learning from primary to secondary)", path: "/programs#datascience" },
  { title: "Train-The-Trainer Programme", desc: "Build a national pool of certified ICT and AI educators.", path: "/programs#cloud" },
  { title: "Digital Workforce Empowerment Programme", desc: "Digital upskilling and using new technologies to improve efficiency and output.", path: "/programs#networking" },
];

const events = [
  { title: "Open Day 2026", date: "March 15, 2026", desc: "Explore our campus and meet the faculty." },
  { title: "Tech Hackathon", date: "April 22-24, 2026", desc: "Join the 48-hour coding challenge." },
  { title: "Career Fair", date: "May 10, 2026", desc: "Connect with our industry partners for placement." },
  { title: "AI Workshop", date: "June 05, 2026", desc: "Hands-on session with the latest AI tools." },
  { title: "Graduation Ceremony", date: "July 20, 2026", desc: "Celebrating our latest tech leaders." },
];

const Index = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1562910859-be83f1df7b56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJsYWNrJTIwc3R1ZGVudHMlMjBoYWNrYXRob258ZW58MHx8MHx8fDA%3D" alt="Students at Kustawi Hackathon" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              Bridging the Digital Skills Gap. Empowering Previously Disadvantaged Talent.
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 font-body max-w-2xl mx-auto">
              Kustawi Institute of Technology is an Accredited digital skills institution equipping women and youth with industry-relevant IT qualifications that lead to employment, entrepreneurship, and participation in the digital economy.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-secondary hover:text-primary-foreground text-primary-foreground font-semibold text-base px-8 transition-colors">
                <Link to="/admissions#apply">Apply Now</Link>
              </Button>
              <Button asChild size="lg" className="bg-white/10 border-2 border-white/20 text-white hover:bg-white/20 text-base px-8 backdrop-blur-sm">
                <Link to="/programs">Explore Programs</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-card py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <FontAwesomeIcon icon={s.icon} className="w-8 h-8 text-accent mx-auto mb-2 block" />
                <div className="text-3xl font-display font-bold text-foreground">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">Our Programs</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            Integrated ICT & Artificial Intelligence Capacity-Building Programmes
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((p) => (
              <Link
                key={p.title}
                to={p.path}
                className="group bg-card border border-border rounded-lg p-6 hover:border-secondary hover:shadow-lg hover:bg-secondary/10 transition-all"
              >
                <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-secondary transition-colors">{p.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                <span className="text-secondary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-secondary hover:border-secondary hover:text-primary-foreground transition-colors">
              <Link to="/programs">View All Programs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Events Carousel */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Stay updated with the latest workshops, hackathons, and networking opportunities at Kustawi.
            </p>
          </div>

          <div className="relative px-12 py-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 3000,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent className="pb-6">
                {events.map((event, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pb-4">
                    <Card className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 h-full">
                      <div className="h-3 bg-primary" />
                      <CardContent className="p-6 text-center">
                        <div className="flex items-center justify-center gap-2 text-primary font-semibold mb-3">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{event.date}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl mb-3 group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 mx-auto max-w-[250px]">
                          {event.desc}
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary hover:text-secondary font-semibold flex items-center gap-1 mx-auto text-center transition-colors">
                          Register Now <ArrowRight className="w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-4 lg:-left-12 border-primary/20 text-primary hover:bg-accent hover:border-accent hover:text-accent-foreground transition-colors" />
              <CarouselNext className="-right-4 lg:-right-12 border-primary/20 text-primary hover:bg-accent hover:border-accent hover:text-accent-foreground transition-colors" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Start Your Journey?</h2>
          <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto">
            Applications for the upcoming semester are now open. Take the first step toward your tech career.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-secondary hover:text-primary-foreground text-primary-foreground font-semibold px-10 transition-colors">
            <Link to="/admissions#apply">Apply Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
