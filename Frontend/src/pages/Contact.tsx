import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field";
import { MapPin, Phone, Mail, Clock, Headphones, BookOpen, Heart } from "lucide-react";
import { toast } from "sonner";

const supportServices = [
  { icon: Headphones, title: "IT Help Desk", desc: "Technical support for students and staff", hours: "Mon-Fri: 8AM-6PM" },
  { icon: BookOpen, title: "Academic Advising", desc: "Course selection and career guidance", hours: "Mon-Fri: 9AM-5PM" },
  { icon: Heart, title: "Student Wellness", desc: "Counseling and wellness support", hours: "Mon-Fri: 8AM-4PM" },
];

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactValues) => {
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/contact/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send inquiry");
      }

      toast.success("Inquiry sent successfully! We'll respond within 24 hours.");
      form.reset();
    } catch (error: any) {
      console.error("Error sending inquiry:", error);
      toast.error(error.message || "Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Contact Us</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            Get in touch with us. We're here to help with any questions or concerns.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Inquiry Form */}
          <div>
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold mb-2" id="inquiry">Send an Inquiry</h2>
              <p className="text-muted-foreground text-sm">
                Fill out the form below or call us at <a href="tel:+263777996402" className="text-accent hover:underline font-semibold">+263 777 996 402</a> or <a href="tel:+27837082515" className="text-accent hover:underline font-semibold">+27 83 708 2515</a>
              </p>
            </div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 bg-card border border-border rounded-lg p-6">
                <FieldGroup>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <Field>
                          <FieldLabel htmlFor="name">Full Name</FieldLabel>
                          <FormControl>
                            <Input id="name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </Field>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <Field>
                          <FieldLabel htmlFor="email">Email</FieldLabel>
                          <FormControl>
                            <Input id="email" type="email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </Field>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <Field>
                          <FieldLabel htmlFor="subject">Subject</FieldLabel>
                          <FormControl>
                            <Input id="subject" {...field} />
                          </FormControl>
                          <FormMessage />
                        </Field>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <Field>
                          <FieldLabel htmlFor="message">Message</FieldLabel>
                          <FormControl>
                            <Textarea id="message" {...field} rows={5} />
                          </FormControl>
                          <FormMessage />
                        </Field>
                      </FormItem>
                    )}
                  />
                </FieldGroup>
                <Button type="submit" disabled={loading} className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 mt-4">
                  {loading ? "Sending..." : "Send Inquiry"}
                </Button>
              </form>
            </Form>
          </div>

          {/* Location & Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold mb-6">Location & Map</h2>
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="h-64 bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-accent mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Chitungwiza</p>
                    <p className="text-xs text-muted-foreground"></p>
                  </div>
                </div>
                <div className="p-4 space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-accent shrink-0" />
                    <span>Chitungwiza</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <div className="flex flex-col">
                      <a href="tel:+263777996402" className="hover:text-accent transition-colors">+263 777 996 402</a>
                      <a href="tel:+27837082515" className="hover:text-accent transition-colors">+27 83 708 2515</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-accent shrink-0" />
                    <span>info@kit.ac.zw</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-accent shrink-0" />
                    <span>Mon - Fri: 8:00 AM - 5:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Services */}
            <div>
              <h2 className="font-display text-2xl font-bold mb-4">Support Services</h2>
              <div className="space-y-3">
                {supportServices.map((s) => (
                  <div key={s.title} className="bg-card border border-border rounded-lg p-4 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <s.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{s.title}</h4>
                      <p className="text-xs text-muted-foreground">{s.desc}</p>
                      <p className="text-xs text-accent mt-1">{s.hours}</p>
                    </div>
                  </div>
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
