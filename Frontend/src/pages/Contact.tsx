import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { MapPin, Phone, Mail, Clock, Headphones, BookOpen, Heart, Send, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const supportServices = [
  { icon: Headphones, title: "IT Help Desk", desc: "Technical support for students and staff", hours: "Mon-Fri: 8AM-6PM", color: "text-primary bg-primary/10 border-primary/20" },
  { icon: BookOpen, title: "Academic Advising", desc: "Course selection and career guidance", hours: "Mon-Fri: 9AM-5PM", color: "text-secondary bg-secondary/10 border-secondary/20" },
  { icon: Heart, title: "Student Wellness", desc: "Counseling and wellness support", hours: "Mon-Fri: 8AM-4PM", color: "text-accent bg-accent/10 border-accent/20" },
];

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

const FloatingField = ({
  label,
  id,
  children,
  index,
  error,
}: {
  label: string;
  id: string;
  children: ReactNode;
  index: number;
  error?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.07, type: "spring", stiffness: 120, damping: 14 }}
    className="flex flex-col gap-1.5"
  >
    <label htmlFor={id} className="text-sm font-semibold text-foreground/80 tracking-wide">
      {label}
    </label>
    {children}
    {error && (
      <motion.p
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        className="text-xs text-destructive"
      >
        {error}
      </motion.p>
    )}
  </motion.div>
);

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (values: ContactValues) => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/contact/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to send inquiry");
      toast.success("Inquiry sent successfully! We'll respond within 24 hours.");
      form.reset();
    } catch (error: any) {
      toast.error(error.message || "Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--secondary)/0.15),transparent_70%)]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-primary-foreground/80 text-xs uppercase tracking-widest font-bold mb-4">
              Get In Touch
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Contact Us
            </h1>
            <p className="text-primary-foreground/70 max-w-xl mx-auto text-base md:text-lg">
              We're here to help. Reach out and we'll get back to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto items-start">

          {/* ── Inquiry Form ── */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h2 className="font-display text-2xl font-bold mb-2" id="inquiry">
                Send an Inquiry
              </h2>
              <p className="text-muted-foreground text-sm">
                Fill out the form below or call{" "}
                <a href="tel:+263777996402" className="text-accent hover:underline font-semibold">
                  <span>Phone / WhatsApp:+263 777 996 402</span>
                  <span>+263 77 652 7713 / +263 242 706476</span>
                  <span>+27 83 708 2515</span>
                </a>{" "}
                or{" "}
                <a href="tel:+27837082515" className="text-accent hover:underline font-semibold">
                  +27 83 708 2515
                </a>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative rounded-2xl border border-border bg-card/60 backdrop-blur-sm shadow-xl overflow-hidden"
            >
              {/* Decorative top bar */}
              <div className="h-1 w-full bg-gradient-to-r from-primary via-secondary to-accent" />

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="p-8 space-y-6">
                  {/* Name + Email row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FloatingField label="Full Name" id="name" index={0} error={fieldState.error?.message}>
                            <FormControl>
                              <Input
                                id="name"
                                placeholder="e.g. Tendai Moyo"
                                className="bg-background/60 border-border/70 focus:border-primary/60 focus:ring-primary/20 transition-all rounded-lg h-11"
                                {...field}
                              />
                            </FormControl>
                          </FloatingField>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FloatingField label="Email Address" id="email" index={1} error={fieldState.error?.message}>
                            <FormControl>
                              <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                className="bg-background/60 border-border/70 focus:border-primary/60 focus:ring-primary/20 transition-all rounded-lg h-11"
                                {...field}
                              />
                            </FormControl>
                          </FloatingField>
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <FloatingField label="Subject" id="subject" index={2} error={fieldState.error?.message}>
                          <FormControl>
                            <Input
                              id="subject"
                              placeholder="What's this about?"
                              className="bg-background/60 border-border/70 focus:border-primary/60 focus:ring-primary/20 transition-all rounded-lg h-11"
                              {...field}
                            />
                          </FormControl>
                        </FloatingField>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field, fieldState }) => (
                      <FormItem>
                        <FloatingField label="Message" id="message" index={3} error={fieldState.error?.message}>
                          <FormControl>
                            <Textarea
                              id="message"
                              placeholder="Tell us how we can help you..."
                              rows={5}
                              className="bg-background/60 border-border/70 focus:border-primary/60 focus:ring-primary/20 transition-all rounded-lg resize-none"
                              {...field}
                            />
                          </FormControl>
                        </FloatingField>
                      </FormItem>
                    )}
                  />

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold h-12 rounded-xl flex items-center gap-2 justify-center text-base shadow-lg shadow-accent/20 transition-all"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Inquiry
                        </>
                      )}
                    </Button>
                  </motion.div>
                </form>
              </Form>
            </motion.div>
          </div>

          {/* ── Info Panel ── */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm shadow-md overflow-hidden"
            >
              <div className="h-1 w-full bg-gradient-to-r from-secondary to-primary" />
              <div className="p-6 space-y-4">
                <h2 className="font-display text-lg font-bold mb-4">Location & Contact</h2>
                {[
                  { icon: MapPin, text: "Address 1: 175 Waller Avenue, Groombridge, Harare, Zimbabwe" },
                  { icon: MapPin, text: "Address 2: 23 Tanganyika House (Ground Floor, Stand 881), Corner 3rd Street and Kwame Nkrumah Avenue, Harare, Zimbabwe" },
                  { icon: Phone, text: "+263 777 996 402 / +27 83 708 2515" },
                  { icon: Mail, text: "info@kit.ac.zw" },
                  { icon: Clock, text: "Mon – Fri: 8:00 AM – 5:00 PM" },
                ].map(({ icon: Icon, text }, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3 text-sm"
                  >
                    <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-secondary" />
                    </div>
                    <span className="text-muted-foreground leading-relaxed pt-1">{text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Support Services */}
            <div>
              <h2 className="font-display text-lg font-bold mb-4">Support Services</h2>
              <div className="space-y-3">
                {supportServices.map((s, i) => (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 4 }}
                    className={`rounded-xl border p-4 flex items-start gap-4 bg-card/60 backdrop-blur-sm transition-all cursor-default ${s.color.split(" ").slice(2).join(" ")} border-border`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${s.color}`}>
                      <s.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm">{s.title}</h4>
                        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{s.desc}</p>
                      <p className="text-xs text-accent font-medium mt-1">{s.hours}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
