import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Headphones, BookOpen, Heart } from "lucide-react";
import { toast } from "sonner";

const supportServices = [
  { icon: Headphones, title: "IT Help Desk", desc: "Technical support for students and staff", hours: "Mon-Fri: 8AM-6PM" },
  { icon: BookOpen, title: "Academic Advising", desc: "Course selection and career guidance", hours: "Mon-Fri: 9AM-5PM" },
  { icon: Heart, title: "Student Wellness", desc: "Counseling and wellness support", hours: "Mon-Fri: 8AM-4PM" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/contact/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send inquiry");
      }

      toast.success("Inquiry sent successfully! We'll respond within 24 hours.");
      setForm({ name: "", email: "", subject: "", message: "" });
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
            <h2 className="font-display text-2xl font-bold mb-6" id="inquiry">Send an Inquiry</h2>
            <form onSubmit={handleSubmit} className="space-y-4 bg-card border border-border rounded-lg p-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5} required />
              </div>
              <Button type="submit" disabled={loading} className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8">
                {loading ? "Sending..." : "Send Inquiry"}
              </Button>
            </form>
          </div>

          {/* Location & Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold mb-6">Location & Map</h2>
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="h-64 bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-accent mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">213 Voortrekker Road, Krugersdorp</p>
                    <p className="text-xs text-muted-foreground">South Africa</p>
                  </div>
                </div>
                <div className="p-4 space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-accent shrink-0" />
                    <span>213 Voortrekker Road, Krugersdorp, South Africa</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-accent shrink-0" />
                    <span>+27 83 708 2515</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-accent shrink-0" />
                    <span>info@tvob.co.za</span>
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
