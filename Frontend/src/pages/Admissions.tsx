import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field";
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

const admissionSchema = z.object({
  // Section A
  program: z.string().min(1, "Please select a programme"),
  nqfLevel: z.string().min(1, "NQF Level is required"),
  modeOfStudy: z.string().min(1, "Please select mode of study"),
  // Section B
  fullName: z.string().min(2, "Full names are required"),
  lastName: z.string().min(2, "Last name is required"),
  idPassportNumber: z.string().min(5, "Valid ID/Passport number is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Please select gender"),
  nationality: z.string().min(2, "Nationality is required"),
  race: z.string().min(1, "Please select race/group"),
  homeAddress: z.string().min(5, "Home address is required"),
  postalCode: z.string().min(3, "Postal code is required"),
  phone: z.string().min(10, "Valid contact number is required"),
  email: z.string().email("Invalid email address"),
  hasDisability: z.string().min(1, "Please select an option"),
  disabilityDetails: z.string().optional(),
  // Section C
  qualification: z.string().min(1, "Please select qualification"),
  institution: z.string().min(2, "Institution name is required"),
  yearCompleted: z.string().min(4, "Year completed is required"),
  overallResult: z.string().min(1, "Overall result is required"),
  englishResult: z.string().min(1, "English result is required"),
  mathResult: z.string().min(1, "Mathematics result is required"),
  itResult: z.string().optional(),
  // Section D
  employer: z.string().optional(),
  position: z.string().optional(),
  duration: z.string().optional(),
  // Additional
  additionalInformation: z.string().optional(),
});

type AdmissionValues = z.infer<typeof admissionSchema>;

const Admissions = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<AdmissionValues>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      program: "",
      nqfLevel: "",
      modeOfStudy: "",
      fullName: "",
      lastName: "",
      idPassportNumber: "",
      dateOfBirth: "",
      gender: "",
      nationality: "",
      race: "",
      homeAddress: "",
      postalCode: "",
      phone: "",
      email: "",
      hasDisability: "no",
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
      additionalInformation: "",
    },
  });

  const onSubmit = async (values: AdmissionValues) => {
    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:5000/api/admissions/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // Section A
          program: values.program,
          nqfLevel: values.nqfLevel,
          modeOfStudy: values.modeOfStudy,
          // Section B
          fullName: values.fullName,
          lastName: values.lastName,
          idPassportNumber: values.idPassportNumber,
          dateOfBirth: values.dateOfBirth,
          gender: values.gender,
          nationality: values.nationality,
          race: values.race,
          homeAddress: values.homeAddress,
          postalCode: values.postalCode,
          phone: values.phone,
          email: values.email,
          hasDisability: values.hasDisability,
          disabilityDetails: values.disabilityDetails,
          // Section C
          qualification: values.qualification,
          institution: values.institution,
          yearCompleted: values.yearCompleted,
          overallResult: values.overallResult,
          englishResult: values.englishResult,
          mathResult: values.mathResult,
          itResult: values.itResult,
          // Section D
          employer: values.employer,
          position: values.position,
          duration: values.duration,
          // Additional information
          additionalInformation: values.additionalInformation,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit application");
      }

      toast.success("Application submitted successfully!");
      form.reset();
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
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
                  {/* Section A: Programme Details */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b pb-2 text-primary">Section A: Programme Details</h3>

                    <FieldGroup>
                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="program"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="program">Programme Name</FieldLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger id="program"><SelectValue placeholder="Select a programme" /></SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="software">Software Development</SelectItem>
                                    <SelectItem value="datascience">Data Science</SelectItem>
                                    <SelectItem value="rpa">RPA & Automation</SelectItem>
                                    <SelectItem value="cloud">Cloud & AI</SelectItem>
                                    <SelectItem value="networking">Networking & Security</SelectItem>
                                    <SelectItem value="certifications">Certification Pathways</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="nqfLevel"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="nqfLevel">NQF Level</FieldLabel>
                                <FormControl>
                                  <Input id="nqfLevel" placeholder="Enter NQF level" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="modeOfStudy"
                        render={({ field }) => (
                          <FormItem>
                            <Field>
                              <FieldLabel htmlFor="modeOfStudy">Mode of Study</FieldLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger id="modeOfStudy"><SelectValue placeholder="Select mode of study" /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="full-time">Full-time</SelectItem>
                                  <SelectItem value="part-time">Part-time</SelectItem>
                                  <SelectItem value="online">Online</SelectItem>
                                  <SelectItem value="blended">Blended</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </Field>
                          </FormItem>
                        )}
                      />
                    </FieldGroup>
                  </div>

                  {/* Section B: Personal Information */}
                  <div className="space-y-6 pt-8">
                    <h3 className="text-lg font-semibold border-b pb-3 text-primary">Section B: Personal Information</h3>

                    <FieldGroup>
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="fullName">Full Names (as per ID)</FieldLabel>
                                <FormControl>
                                  <Input id="fullName" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="lastName">Last Name / Surname</FieldLabel>
                                <FormControl>
                                  <Input id="lastName" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="idPassportNumber"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="idPassportNumber">ID / Passport Number</FieldLabel>
                                <FormControl>
                                  <Input id="idPassportNumber" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="dateOfBirth"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="dateOfBirth">Date of Birth</FieldLabel>
                                <FormControl>
                                  <Input id="dateOfBirth" type="date" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="gender"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="gender">Gender</FieldLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger id="gender"><SelectValue placeholder="Select gender" /></SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="nationality"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="nationality">Nationality</FieldLabel>
                                <FormControl>
                                  <Input id="nationality" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="race"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="race">Population group / Race</FieldLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger id="race"><SelectValue placeholder="Select race/group" /></SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="african">African</SelectItem>
                                    <SelectItem value="coloured">Coloured</SelectItem>
                                    <SelectItem value="indian">Indian</SelectItem>
                                    <SelectItem value="white">White</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="postalCode"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="postalCode">Postal Code</FieldLabel>
                                <FormControl>
                                  <Input id="postalCode" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="homeAddress"
                        render={({ field }) => (
                          <FormItem>
                            <Field>
                              <FieldLabel htmlFor="homeAddress">Home Address</FieldLabel>
                              <FormControl>
                                <Textarea id="homeAddress" placeholder="Enter your full home address" rows={3} {...field} />
                              </FormControl>
                              <FormMessage />
                            </Field>
                          </FormItem>
                        )}
                      />

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="phone">Contact Number</FieldLabel>
                                <FormControl>
                                  <Input id="phone" type="tel" {...field} />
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
                                <FieldLabel htmlFor="email">Email Address</FieldLabel>
                                <FormControl>
                                  <Input id="email" type="email" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="space-y-4">
                        <FormField
                          control={form.control}
                          name="hasDisability"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="hasDisability">Do you have a disability?</FieldLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger id="hasDisability"><SelectValue placeholder="Select option" /></SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="yes">Yes</SelectItem>
                                    <SelectItem value="no">No</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />

                        {form.watch("hasDisability") === "yes" && (
                          <FormField
                            control={form.control}
                            name="disabilityDetails"
                            render={({ field }) => (
                              <FormItem className="animate-in fade-in slide-in-from-top-2 duration-300">
                                <Field>
                                  <FieldLabel htmlFor="disabilityDetails">Please list your disabilities</FieldLabel>
                                  <FormControl>
                                    <Textarea
                                      id="disabilityDetails"
                                      placeholder="Provide details about your disability..."
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </Field>
                              </FormItem>
                            )}
                          />
                        )}
                      </div>
                    </FieldGroup>
                  </div>

                  {/* Section C: Academic History */}
                  <div className="space-y-6 pt-8">
                    <h3 className="text-lg font-semibold border-b pb-3 text-primary">Section C: Academic History</h3>

                    <FieldGroup>
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="qualification"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="qualification">Qualification</FieldLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger id="qualification"><SelectValue placeholder="Select qualification" /></SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="matric">Grade 12 / Matric</SelectItem>
                                    <SelectItem value="other">Other Qualification</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="institution"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="institution">Institution</FieldLabel>
                                <FormControl>
                                  <Input id="institution" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="yearCompleted"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="yearCompleted">Year Completed</FieldLabel>
                                <FormControl>
                                  <Input id="yearCompleted" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="overallResult"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="overallResult">Result</FieldLabel>
                                <FormControl>
                                  <Input id="overallResult" placeholder="Overall result/average" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="space-y-4 pt-4">
                        <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Subjects Passed in Matric</h4>
                        <div className="grid md:grid-cols-3 gap-6">
                          <FormField
                            control={form.control}
                            name="englishResult"
                            render={({ field }) => (
                              <FormItem>
                                <Field>
                                  <FieldLabel htmlFor="englishResult">English (%)</FieldLabel>
                                  <div className="relative">
                                    <FormControl>
                                      <Input id="englishResult" type="number" className="pr-8" {...field} />
                                    </FormControl>
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                                  </div>
                                  <FormMessage />
                                </Field>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="mathResult"
                            render={({ field }) => (
                              <FormItem>
                                <Field>
                                  <FieldLabel htmlFor="mathResult">Mathematics (%)</FieldLabel>
                                  <div className="relative">
                                    <FormControl>
                                      <Input id="mathResult" type="number" className="pr-8" {...field} />
                                    </FormControl>
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                                  </div>
                                  <FormMessage />
                                </Field>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="itResult"
                            render={({ field }) => (
                              <FormItem>
                                <Field>
                                  <FieldLabel htmlFor="itResult">Computer Technology / IT (%)</FieldLabel>
                                  <div className="relative">
                                    <FormControl>
                                      <Input id="itResult" type="number" placeholder="If applicable" className="pr-8" {...field} />
                                    </FormControl>
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                                  </div>
                                  <FormMessage />
                                </Field>
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    </FieldGroup>
                  </div>

                  {/* Section D: Employment History */}
                  <div className="space-y-6 pt-8">
                    <h3 className="text-lg font-semibold border-b pb-3 text-primary">Section D: Employment History (if applicable)</h3>

                    <FieldGroup>
                      <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="employer"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="employer">Employer</FieldLabel>
                                <FormControl>
                                  <Input id="employer" placeholder="Company name" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="position"
                          render={({ field }) => (
                            <FormItem>
                              <Field>
                                <FieldLabel htmlFor="position">Position</FieldLabel>
                                <FormControl>
                                  <Input id="position" placeholder="Your job title" {...field} />
                                </FormControl>
                                <FormMessage />
                              </Field>
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="duration"
                        render={({ field }) => (
                          <FormItem>
                            <Field>
                              <FieldLabel htmlFor="duration">Duration</FieldLabel>
                              <FormControl>
                                <Input id="duration" placeholder="e.g., 2 years" {...field} />
                              </FormControl>
                              <FormMessage />
                            </Field>
                          </FormItem>
                        )}
                      />
                    </FieldGroup>
                  </div>

                  <div className="space-y-6 pt-8">
                    <h3 className="text-lg font-semibold border-b pb-3 text-primary">Additional Information</h3>
                    <FieldGroup>
                      <FormField
                        control={form.control}
                        name="additionalInformation"
                        render={({ field }) => (
                          <FormItem>
                            <Field>
                              <FieldLabel htmlFor="additionalInformation">Anything else you'd like us to know?</FieldLabel>
                              <FormControl>
                                <Textarea id="additionalInformation" placeholder="Tell us about yourself..." rows={4} {...field} />
                              </FormControl>
                              <FormMessage />
                            </Field>
                          </FormItem>
                        )}
                      />
                    </FieldGroup>
                  </div>
                  <Button
                    type="submit"
                    className="bg-primary hover:bg-secondary hover:text-primary-foreground text-primary-foreground font-semibold px-8 transition-colors"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </Button>
                </form>
              </Form>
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
