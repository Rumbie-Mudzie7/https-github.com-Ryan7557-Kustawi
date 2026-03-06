import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FileText, ClipboardList, HelpCircle } from "lucide-react";
import { toast } from "sonner";

const faqs = [
  { q: "What are the entry requirements?", a: "Requirements vary by program. Generally, you need a high school diploma or equivalent with a focus on mathematics and science." },
  { q: "Can I apply for financial aid?", a: "Yes, we offer various scholarships and bursaries. Visit our financial aid office or contact admissions for details." },
  { q: "When do applications open?", a: "Applications for Semester 1 open in October and close in January. Semester 2 applications run from April to June." },
  { q: "Is there an application fee?", a: "A non-refundable application fee of $50 is required with all applications." },
  { q: "Can I transfer credits from another institution?", a: "Yes, we accept transfer credits on a case-by-case basis. Submit your transcripts for evaluation." },
  { q: "Do you offer online programs?", a: "Select programs are available in hybrid or fully online formats. Check individual program pages for availability." },
];

const Admissions = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    lastName: "",
    email: "",
    phone: "",
    program: "",
    nqfLevel: "",
    modeOfStudy: "",
    idPassportNumber: "",
    dateOfBirth: "",
    gender: "",
    nationality: "",
    race: "",
    homeAddress: "",
    postalCode: "",
    hasDisability: "",
    disabilityDetails: "",
    qualification: "",
    institution: "",
    yearCompleted: "",
    overallResult: "",
    englishResult: "",
    mathResult: "",
    itResult: "",
    employer: "",
    position: "",
    duration: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:5000/api/admissions/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // Section A
          program: formData.program,
          nqfLevel: formData.nqfLevel,
          modeOfStudy: formData.modeOfStudy,
          // Section B
          fullName: formData.fullName,
          lastName: formData.lastName,
          idPassportNumber: formData.idPassportNumber,
          dateOfBirth: formData.dateOfBirth,
          gender: formData.gender,
          nationality: formData.nationality,
          race: formData.race,
          homeAddress: formData.homeAddress,
          postalCode: formData.postalCode,
          phone: formData.phone,
          email: formData.email,
          hasDisability: formData.hasDisability,
          disabilityDetails: formData.disabilityDetails,
          // Section C
          qualification: formData.qualification,
          institution: formData.institution,
          yearCompleted: formData.yearCompleted,
          overallResult: formData.overallResult,
          englishResult: formData.englishResult,
          mathResult: formData.mathResult,
          itResult: formData.itResult,
          // Section D
          employer: formData.employer,
          position: formData.position,
          duration: formData.duration,
          // Additional information
          additionalInformation: formData.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit application");
      }

      toast.success("Application submitted successfully!");
      setFormData({
        fullName: "",
        lastName: "",
        email: "",
        phone: "",
        program: "",
        nqfLevel: "",
        modeOfStudy: "",
        idPassportNumber: "",
        dateOfBirth: "",
        gender: "",
        nationality: "",
        race: "",
        homeAddress: "",
        postalCode: "",
        hasDisability: "",
        disabilityDetails: "",
        qualification: "",
        institution: "",
        yearCompleted: "",
        overallResult: "",
        englishResult: "",
        mathResult: "",
        itResult: "",
        employer: "",
        position: "",
        duration: "",
        message: "",
      });
    } catch (error: any) {
      console.error("Submission error:", error);
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Admissions</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">
            Begin your journey at ICT College. Apply today and shape your future in technology.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 max-w-5xl">
        <Accordion type="single" collapsible className="space-y-6" defaultValue="apply">
          {/* Application Form */}
          <AccordionItem value="apply" id="apply" className="border border-border rounded-xl px-8 md:px-12 bg-card shadow-sm">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><FileText className="w-5 h-5 text-accent" /> Application Form</span>
            </AccordionTrigger>
            <AccordionContent className="pb-12 pt-4">
              <form onSubmit={handleSubmit} className="space-y-12">
                {/* Section A: Programme Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold border-b pb-2 text-primary">Section A: Programme Details</h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="program">Programme Name</Label>
                      <Select value={formData.program} onValueChange={v => setFormData({ ...formData, program: v })}>
                        <SelectTrigger id="program"><SelectValue placeholder="Select a programme" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="software">Software Development</SelectItem>
                          <SelectItem value="datascience">Data Science</SelectItem>
                          <SelectItem value="rpa">RPA & Automation</SelectItem>
                          <SelectItem value="cloud">Cloud & AI</SelectItem>
                          <SelectItem value="networking">Networking & Security</SelectItem>
                          <SelectItem value="certifications">Certification Pathways</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nqfLevel">NQF Level</Label>
                      <Input
                        id="nqfLevel"
                        placeholder="Enter NQF level"
                        value={formData.nqfLevel}
                        onChange={e => setFormData({ ...formData, nqfLevel: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="modeOfStudy">Mode of Study</Label>
                    <Select value={formData.modeOfStudy} onValueChange={v => setFormData({ ...formData, modeOfStudy: v })}>
                      <SelectTrigger id="modeOfStudy"><SelectValue placeholder="Select mode of study" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                        <SelectItem value="online">Online</SelectItem>
                        <SelectItem value="blended">Blended</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Section B: Personal Information */}
                <div className="space-y-6 pt-8">
                  <h3 className="text-lg font-semibold border-b pb-3 text-primary">Section B: Personal Information</h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Names (as per ID)</Label>
                      <Input id="fullName" value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name / Surname</Label>
                      <Input id="lastName" value={formData.lastName} onChange={e => setFormData({ ...formData, lastName: e.target.value })} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="idPassportNumber">ID / Passport Number</Label>
                      <Input id="idPassportNumber" value={formData.idPassportNumber} onChange={e => setFormData({ ...formData, idPassportNumber: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <Input id="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={e => setFormData({ ...formData, dateOfBirth: e.target.value })} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <Select value={formData.gender} onValueChange={v => setFormData({ ...formData, gender: v })}>
                        <SelectTrigger id="gender"><SelectValue placeholder="Select gender" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nationality">Nationality</Label>
                      <Input id="nationality" value={formData.nationality} onChange={e => setFormData({ ...formData, nationality: e.target.value })} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="race">Population group / Race</Label>
                      <Select value={formData.race} onValueChange={v => setFormData({ ...formData, race: v })}>
                        <SelectTrigger id="race"><SelectValue placeholder="Select race/group" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="african">African</SelectItem>
                          <SelectItem value="coloured">Coloured</SelectItem>
                          <SelectItem value="indian">Indian</SelectItem>
                          <SelectItem value="white">White</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">Postal Code</Label>
                      <Input id="postalCode" value={formData.postalCode} onChange={e => setFormData({ ...formData, postalCode: e.target.value })} required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="homeAddress">Home Address</Label>
                    <Textarea id="homeAddress" value={formData.homeAddress} onChange={e => setFormData({ ...formData, homeAddress: e.target.value })} placeholder="Enter your full home address" rows={3} required />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Contact Number</Label>
                      <Input id="phone" type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="hasDisability">Do you have a disability?</Label>
                      <Select value={formData.hasDisability} onValueChange={v => setFormData({ ...formData, hasDisability: v })}>
                        <SelectTrigger id="hasDisability"><SelectValue placeholder="Select option" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="yes">Yes</SelectItem>
                          <SelectItem value="no">No</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {formData.hasDisability === "yes" && (
                      <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                        <Label htmlFor="disabilityDetails">Please list your disabilities</Label>
                        <Textarea
                          id="disabilityDetails"
                          value={formData.disabilityDetails}
                          onChange={e => setFormData({ ...formData, disabilityDetails: e.target.value })}
                          placeholder="Provide details about your disability..."
                          required
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Section C: Academic History */}
                <div className="space-y-6 pt-8">
                  <h3 className="text-lg font-semibold border-b pb-3 text-primary">Section C: Academic History</h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="qualification">Qualification</Label>
                      <Select value={formData.qualification} onValueChange={v => setFormData({ ...formData, qualification: v })}>
                        <SelectTrigger id="qualification"><SelectValue placeholder="Select qualification" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="matric">Grade 12 / Matric</SelectItem>
                          <SelectItem value="other">Other Qualification</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="institution">Institution</Label>
                      <Input id="institution" value={formData.institution} onChange={e => setFormData({ ...formData, institution: e.target.value })} required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="yearCompleted">Year Completed</Label>
                      <Input id="yearCompleted" value={formData.yearCompleted} onChange={e => setFormData({ ...formData, yearCompleted: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="overallResult">Result</Label>
                      <Input id="overallResult" value={formData.overallResult} onChange={e => setFormData({ ...formData, overallResult: e.target.value })} placeholder="Overall result/average" required />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4">
                    <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Subjects Passed in Matric</h4>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="englishResult">English (%)</Label>
                        <div className="relative">
                          <Input
                            id="englishResult"
                            type="number"
                            value={formData.englishResult}
                            onChange={e => setFormData({ ...formData, englishResult: e.target.value })}
                            className="pr-8"
                            required
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="mathResult">Mathematics (%)</Label>
                        <div className="relative">
                          <Input
                            id="mathResult"
                            type="number"
                            value={formData.mathResult}
                            onChange={e => setFormData({ ...formData, mathResult: e.target.value })}
                            className="pr-8"
                            required
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="itResult">Computer Technology / IT (%)</Label>
                        <div className="relative">
                          <Input
                            id="itResult"
                            type="number"
                            value={formData.itResult}
                            onChange={e => setFormData({ ...formData, itResult: e.target.value })}
                            placeholder="If applicable"
                            className="pr-8"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section D: Employment History */}
                <div className="space-y-6 pt-8">
                  <h3 className="text-lg font-semibold border-b pb-3 text-primary">Section D: Employment History (if applicable)</h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="employer">Employer</Label>
                      <Input id="employer" value={formData.employer} onChange={e => setFormData({ ...formData, employer: e.target.value })} placeholder="Company name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="position">Position</Label>
                      <Input id="position" value={formData.position} onChange={e => setFormData({ ...formData, position: e.target.value })} placeholder="Your job title" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input id="duration" value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} placeholder="e.g., 2 years" />
                  </div>
                </div>

                <div className="space-y-6 pt-8">
                  <h3 className="text-lg font-semibold border-b pb-3 text-primary">Additional Information</h3>
                  <div className="space-y-2">
                    <Label htmlFor="message">Anything else you'd like us to know?</Label>
                    <Textarea id="message" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} placeholder="Tell us about yourself..." rows={4} />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              </form>
            </AccordionContent>
          </AccordionItem>

          {/* Requirements */}
          <AccordionItem value="requirements" id="requirements" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><ClipboardList className="w-5 h-5 text-accent" /> Requirements</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6 space-y-4 text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground mb-2">General Requirements</h4>
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li>Completed high school diploma or equivalent</li>
                  <li>Minimum GPA of 2.5 or equivalent</li>
                  <li>Mathematics proficiency (Grade C or above)</li>
                  <li>English language proficiency</li>
                  <li>Valid identification document</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Documents Required</h4>
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li>Certified copies of academic transcripts</li>
                  <li>National ID or passport copy</li>
                  <li>Two passport-sized photographs</li>
                  <li>Proof of residence</li>
                  <li>Application fee receipt</li>
                </ul>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* FAQs */}
          <AccordionItem value="faqs" id="faqs" className="border border-border rounded-lg px-6 bg-card">
            <AccordionTrigger className="text-xl font-display font-semibold hover:no-underline">
              <span className="flex items-center gap-3"><HelpCircle className="w-5 h-5 text-accent" /> FAQs</span>
            </AccordionTrigger>
            <AccordionContent className="pb-6">
              <div className="space-y-4">
                {faqs.map((f, i) => (
                  <div key={i} className="border-b border-border pb-3 last:border-0">
                    <h4 className="font-semibold text-sm mb-1">{f.q}</h4>
                    <p className="text-sm text-muted-foreground">{f.a}</p>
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

export default Admissions;
