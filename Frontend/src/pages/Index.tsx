import { Link } from "react-router-dom";
import { GraduationCap, Users, BookOpen, Award, ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import heroStudents from "@/assets/hero-students.jpg";

const stats = [
  { icon: GraduationCap, label: "Students Enrolled", value: "5,000+" },
  { icon: Users, label: "Expert Faculty", value: "120+" },
  { icon: BookOpen, label: "Programs Offered", value: "25+" },
  { icon: Award, label: "Industry Partners", value: "50+" },
];

const programs = [
  { title: "Software Development", desc: "Build full-stack applications with modern frameworks.", path: "/programs#software" },
  { title: "Data Science", desc: "Harness the power of data analytics and ML.", path: "/programs#datascience" },
  { title: "Cloud & AI", desc: "Master cloud platforms and artificial intelligence.", path: "/programs#cloud" },
  { title: "Networking & Security", desc: "Secure the digital infrastructure of tomorrow.", path: "/programs#networking" },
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
          <img src={heroStudents} alt="Students at Green Oak Campus" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-gradient opacity-80" />
        </div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              Bridging the Digital Skills Gap. Empowering Previously Disadvantaged Talent.
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 font-body max-w-2xl mx-auto">
              The Valley of Blessings (TVoB) is a QCTO-accredited digital skills institution equipping women and youth with industry-relevant IT qualifications that lead to employment, entrepreneurship, and participation in the digital economy.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base px-8">
                <Link to="/admissions#apply">Apply Now</Link>
              </Button>
              <Button asChild size="lg" className="bg-primary-foreground/20 border-2 border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground/30 text-base px-8 backdrop-blur-sm">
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
                <s.icon className="w-8 h-8 text-accent mx-auto mb-2" />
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
            Industry-ready curricula designed with leading tech companies.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((p) => (
              <Link
                key={p.title}
                to={p.path}
                className="group bg-card border border-border rounded-lg p-6 hover:border-primary/40 hover:shadow-lg transition-all"
              >
                <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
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
              Stay updated with the latest workshops, hackathons, and networking opportunities at TVoB.
            </p>
          </div>

          <div className="relative px-12">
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
              <CarouselContent>
                {events.map((event, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <Card className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 h-full">
                      <div className="h-3 bg-accent" />
                      <CardContent className="p-6 text-center">
                        <div className="flex items-center justify-center gap-2 text-accent font-semibold mb-3">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{event.date}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl mb-3 group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 mx-auto max-w-[250px]">
                          {event.desc}
                        </p>
                        <Button variant="link" className="p-0 h-auto text-primary font-semibold flex items-center gap-1 mx-auto text-center">
                          Register Now <ArrowRight className="w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-4 lg:-left-12 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground" />
              <CarouselNext className="-right-4 lg:-right-12 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Start Your Journey?</h2>
          <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto">
            Applications for the upcoming semester are now open. Take the first step toward your tech career.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-10">
            <Link to="/admissions#apply">Apply Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
