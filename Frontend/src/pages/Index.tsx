import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartSimple, faMicrochip, faChartLine, faSchool } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const stats = [
  { 
    icon: faChartSimple, 
    label: "Practical, hands-on programmes aligned with employer needs.", 
    value: "Industry-Ready Training", 
    color: "text-secondary bg-secondary/10 border-secondary/20" 
  },
  { 
    icon: faMicrochip, 
    label: "Online, hybrid, weekend, and after-school options.", 
    value: "Flexible Learning", 
    color: "text-primary bg-primary/10 border-primary/20" 
  },
  { 
    icon: faChartLine, 
    label: "AI, coding, cybersecurity, digital business, data, and emerging technologies.", 
    value: "Career-Focused Skills", 
    color: "text-accent bg-accent/10 border-accent/20" 
  },
  { 
    icon: faSchool, 
    label: "Supporting Smart Zimbabwe 2030 through digital transformation and innovation.", 
    value: "National Development Alignment", 
    color: "text-secondary bg-secondary/10 border-secondary/20" 
  },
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
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1562910859-be83f1df7b56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJsYWNrJTIwc3R1ZGVudHMlMjBoYWNrYXRob258ZW58MHx8MHx8fDA%3D" alt="Students at Kustawi Hackathon" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              Building Zimbabwe's Industry-Ready Digital Workforce
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 font-body max-w-2xl mx-auto">
              KIT equips students, youth, professionals, and communities with practical digital and technology skills aligned with the future of work, innovation, and Smart Zimbabwe.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-secondary hover:text-primary-foreground text-primary-foreground font-semibold text-base px-8 transition-colors">
                <Link to="/admissions#apply">Apply Now</Link>
              </Button>
              <Button asChild size="lg" className="bg-white/10 border-2 border-white/20 text-white hover:bg-white/20 text-base px-8 backdrop-blur-sm">
                <Link to="/programs">Explore Programs</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats / Future Readiness */}
      <section className="py-16 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Why Students Choose KIT</h2>
            <p className="text-muted-foreground text-sm md:text-base font-body">
              Bridging the gap between standard education and industrial requirements.
            </p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 12 } }
                }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="relative bg-background/50 backdrop-blur-sm border border-border/80 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-secondary/40 opacity-0 hover:opacity-100 transition-opacity rounded-full" />
                <div>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 border ${s.color}`}>
                    <FontAwesomeIcon icon={s.icon} className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-display font-extrabold text-foreground mb-2">{s.value}</div>
                  <div className="text-sm text-muted-foreground font-body leading-relaxed max-w-[200px] mx-auto">{s.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-4xl font-bold mb-4"
            >
              Our Core Programmes
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground font-body text-base md:text-lg max-w-xl mx-auto"
            >
              Integrated ICT & Artificial Intelligence Capacity-Building Programmes tailored for different stages.
            </motion.p>
          </div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {programs.map((p) => (
              <motion.div
                key={p.title}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="flex"
              >
                <Link
                  to={p.path}
                  className="group flex flex-col justify-between w-full bg-card/60 backdrop-blur-xs border border-border hover:border-secondary/40 rounded-xl p-6 hover:shadow-xl hover:bg-secondary/5 transition-all duration-300"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-300">
                      <ArrowRight className="w-5 h-5 text-secondary group-hover:text-white group-hover:rotate-[-45deg] transition-all duration-300" />
                    </div>
                    <h3 className="font-display font-bold text-lg mb-2 text-foreground group-hover:text-secondary transition-colors duration-300">
                      {p.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6">
                      {p.desc}
                    </p>
                  </div>
                  <span className="text-secondary text-sm font-semibold flex items-center gap-1 mt-auto">
                    Explore Details <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-secondary hover:border-secondary hover:text-primary-foreground font-semibold transition-all duration-300 px-6 py-5 h-auto">
                <Link to="/programs">View All Programs</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Events Carousel */}
      <section className="py-24 bg-muted/40 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-muted-foreground font-body text-base md:text-lg max-w-xl mx-auto">
              Stay updated with the latest workshops, hackathons, and networking opportunities at Kustawi.
            </p>
          </div>

          <div className="relative px-4 sm:px-12 py-6">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 3500,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent className="pb-6">
                {events.map((event, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pb-4">
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="h-full"
                    >
                      <Card className="border border-border/80 bg-background shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between rounded-xl">
                        <div className={`h-2 w-full ${index % 2 === 0 ? 'bg-secondary' : 'bg-primary'}`} />
                        <CardContent className="p-6 flex flex-col justify-between flex-grow">
                          <div>
                            <div className="flex items-center gap-2 text-secondary font-bold mb-4">
                              <Calendar className="w-4 h-4" />
                              <span className="text-xs uppercase tracking-wider">{event.date}</span>
                            </div>
                            <h3 className="font-display font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                              {event.title}
                            </h3>
                            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
                              {event.desc}
                            </p>
                          </div>
                          <Button variant="link" className="p-0 h-auto text-primary hover:text-secondary font-semibold flex items-center gap-1.5 transition-colors group-hover:translate-x-1.5 self-start">
                            Register Now <ArrowRight className="w-4 h-4" />
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-4 sm:-left-12 border-primary/20 text-primary hover:bg-secondary hover:border-secondary hover:text-white transition-all animate-none" />
              <CarouselNext className="-right-4 sm:-right-12 border-primary/20 text-primary hover:bg-secondary hover:border-secondary hover:text-white transition-all animate-none" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden bg-secondary">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-secondary-foreground text-xs uppercase tracking-widest font-bold">
              Shape the Future
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight">
              Start Your Digital Future Today
            </h2>
            <p className="text-primary-foreground/80 font-body text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Join a new generation of innovators, creators, and industry-ready professionals shaping Zimbabwe’s digital economy.
            </p>
            <div className="pt-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <Button asChild size="lg" className="bg-white hover:bg-secondary text-primary hover:text-white font-bold px-10 py-6 h-auto text-base rounded-xl shadow-2xl transition-all duration-300">
                  <Link to="/admissions#apply">Apply Now</Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
