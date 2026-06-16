import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { FileText, ClipboardList, HelpCircle, User, Building2, ArrowRight, CheckCircle2, Send, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/animate-ui/components/radix/dropdown-menu";
import { cn } from "@/lib/utils";

/* ─── Data ──────────────────────────────────────────────── */
const faqs = [
  { q: "What are the entry requirements?", a: "Requirements vary by program. Generally, you need a high school diploma or equivalent with a focus on mathematics and science." },
  { q: "Can I apply for financial aid?", a: "Yes, we offer various scholarships and bursaries. Visit our financial aid office or contact admissions for details." },
  { q: "When do applications open?", a: "Applications for Semester 1 open in October and close in January. Semester 2 applications run from April to June." },
  { q: "Is there an application fee?", a: "A non-refundable application fee of $50 is required with all applications." },
  { q: "Can I transfer credits from another institution?", a: "Yes, we accept transfer credits on a case-by-case basis. Submit your transcripts for evaluation." },
  { q: "Do you offer online programs?", a: "Select programs are available in hybrid or fully online formats. Check individual program pages for availability." },
];

/* ─── Schemas ────────────────────────────────────────────── */
const admissionSchema = z.object({
  program: z.string().min(1, "Please select a programme"),
  modeOfStudy: z.string().min(1, "Please select mode of study"),
  fullName: z.string().min(2, "Full names are required"),
  lastName: z.string().min(2, "Last name is required"),
  idPassportNumber: z.string().min(5, "Valid ID/Passport number is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Please select gender"),
  nationality: z.string().min(2, "Nationality is required"),
  race: z.string().min(1, "Please select race/group"),
  homeAddress: z.string().min(5, "Home address is required"),
  phone: z.string().min(10, "Valid contact number is required"),
  email: z.string().email("Invalid email address"),
  hasDisability: z.string().min(1, "Please select an option"),
  disabilityDetails: z.string().optional(),
  qualification: z.string().min(1, "Please select qualification"),
  institution: z.string().min(2, "Institution name is required"),
  yearCompleted: z.string().min(4, "Year completed is required"),
  overallResult: z.string().min(1, "Overall result is required"),
  employer: z.string().optional(),
  position: z.string().optional(),
  duration: z.string().optional(),
  additionalInformation: z.string().optional(),
});

const organizationSchema = z.object({
  institutionName: z.string().min(2, "Institution name is required"),
  institutionType: z.string().min(1, "Please select an institution type"),
  registrationNumber: z.string().min(2, "Registration/License number is required"),
  taxNumber: z.string().optional(),
  industrySector: z.string().min(2, "Industry/Sector is required"),
  physicalAddress: z.string().min(5, "Physical address is required"),
  cityProvinceCountry: z.string().min(2, "City / Province / Country is required"),
  gpsCoordinates: z.string().optional(),
  contactPersonFullName: z.string().min(2, "Contact person full name is required"),
  contactPersonPosition: z.string().min(2, "Position is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid contact number is required"),
  program: z.string().min(1, "Please select a programme"),
  numberOfTrainees: z.string().min(1, "Number of trainees is required"),
  additionalInformation: z.string().optional(),
});

type AdmissionValues = z.infer<typeof admissionSchema>;
type OrganizationValues = z.infer<typeof organizationSchema>;

/* ─── Reusable styled field wrapper ─────────────────────── */
const StyledField = ({
  label,
  id,
  children,
  optional,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
  optional?: boolean;
}) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-sm font-semibold text-foreground/80 tracking-wide flex items-center gap-1.5">
      {label}
      {optional && (
        <span className="text-xs font-normal text-muted-foreground">(Optional)</span>
      )}
    </label>
    {children}
  </div>
);

/* ─── Section header ─────────────────────────────────────── */
const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="relative mb-6">
    <div className="flex items-center gap-3">
      <div className="h-px flex-1 bg-border" />
      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">{title}</span>
      <div className="h-px flex-1 bg-border" />
    </div>
    {subtitle && <p className="text-xs text-muted-foreground text-center mt-1.5">{subtitle}</p>}
  </div>
);

/* ─── Animated Select Component ─────────────────────────── */
interface Option {
  value: string;
  label: string;
}

const AnimatedSelect = ({
  value,
  onValueChange,
  placeholder = "Select an option",
  options,
  id,
}: {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  options: Option[];
  id?: string;
}) => {
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          id={id}
          type="button"
          className={cn(
            "flex w-full items-center justify-between rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/60 disabled:cursor-not-allowed disabled:opacity-50 text-left font-normal h-11 text-foreground",
            "aria-invalid:border-destructive aria-invalid:ring-destructive"
          )}
        >
          <span className={cn("truncate", !selectedOption && "text-muted-foreground")}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown className="h-4 w-4 opacity-50 shrink-0" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)] min-w-[200px] bg-popover/95 backdrop-blur-md border border-border rounded-xl shadow-xl p-1 z-50">
        <DropdownMenuRadioGroup value={value} onValueChange={onValueChange}>
          {options.map((opt) => (
            <DropdownMenuRadioItem
              key={opt.value}
              value={opt.value}
              className="cursor-pointer text-sm py-2 px-3 rounded-lg flex items-center transition-colors focus:bg-accent/50 focus:text-accent-foreground data-[state=checked]:text-primary font-medium outline-none focus:outline-none focus:ring-0"
            >
              {opt.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

/* ─── Slide animation variants ───────────────────────────── */
const slideVariants = {
  enterFromRight: { x: 60, opacity: 0 },
  enterFromLeft: { x: -60, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exitToRight: { x: 60, opacity: 0 },
  exitToLeft: { x: -60, opacity: 0 },
};

const inputClass =
  "bg-background/60 border-border/70 focus:border-primary/60 focus:ring-primary/20 transition-all rounded-lg h-11 text-sm";
const textareaClass =
  "bg-background/60 border-border/70 focus:border-primary/60 focus:ring-primary/20 transition-all rounded-lg text-sm resize-none";

/* ─── Main Component ─────────────────────────────────────── */
const Admissions = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrgSubmitting, setIsOrgSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<"individuals" | "organizations">("individuals");
  const [prevTab, setPrevTab] = useState<"individuals" | "organizations">("individuals");

  const form = useForm<AdmissionValues>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      program: "", modeOfStudy: "", fullName: "", lastName: "", idPassportNumber: "",
      dateOfBirth: "", gender: "", nationality: "", race: "", homeAddress: "",
      phone: "", email: "", hasDisability: "no", disabilityDetails: "",
      qualification: "", institution: "", yearCompleted: "", overallResult: "",
      employer: "", position: "", duration: "", additionalInformation: "",
    },
  });

  const orgForm = useForm<OrganizationValues>({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      institutionName: "", institutionType: "", registrationNumber: "", taxNumber: "",
      industrySector: "", physicalAddress: "", cityProvinceCountry: "", gpsCoordinates: "",
      contactPersonFullName: "", contactPersonPosition: "", email: "", phone: "",
      program: "", numberOfTrainees: "", additionalInformation: "",
    },
  });

  const switchTab = (tab: "individuals" | "organizations") => {
    if (tab === activeTab) return;
    setPrevTab(activeTab);
    setActiveTab(tab);
  };

  const isGoingRight = activeTab === "organizations" && prevTab === "individuals";

  const onSubmit = async (values: AdmissionValues) => {
    setIsSubmitting(true);
    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
      const response = await fetch(`${apiUrl}/api/admissions/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          program: values.program, modeOfStudy: values.modeOfStudy, fullName: values.fullName,
          lastName: values.lastName, idPassportNumber: values.idPassportNumber, dateOfBirth: values.dateOfBirth,
          gender: values.gender, nationality: values.nationality, race: values.race,
          homeAddress: values.homeAddress, phone: values.phone, email: values.email,
          hasDisability: values.hasDisability, disabilityDetails: values.disabilityDetails,
          qualification: values.qualification, institution: values.institution,
          yearCompleted: values.yearCompleted, overallResult: values.overallResult,
          employer: values.employer, position: values.position, duration: values.duration,
          additionalInformation: values.additionalInformation,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to submit application");
      toast.success("Application submitted successfully!");
      form.reset();
    } catch (error: any) {
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onOrgSubmit = async (values: OrganizationValues) => {
    setIsOrgSubmitting(true);
    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
      const response = await fetch(`${apiUrl}/api/admissions/organization`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to submit organization application");
      toast.success("Organization application submitted successfully!");
      orgForm.reset();
    } catch (error: any) {
      toast.error(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsOrgSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,hsl(var(--accent)/0.12),transparent_65%)]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-primary-foreground/80 text-xs uppercase tracking-widest font-bold mb-4">
              Join Kustawi
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Admissions
            </h1>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto text-base md:text-lg">
              Begin your journey at ICT College. Apply today and shape your future in technology.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 max-w-5xl">
        <Accordion type="single" collapsible className="space-y-6" defaultValue="apply">

          {/* ── Application Form ── */}
          <AccordionItem value="apply" id="apply" className="border border-border rounded-2xl overflow-hidden bg-card shadow-md">
            <AccordionTrigger className="px-8 py-6 text-xl font-display font-semibold hover:no-underline hover:bg-muted/30 transition-colors">
              <span className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                Application Form
              </span>
            </AccordionTrigger>

            <AccordionContent className="pb-0">
              {/* ── Custom Animated Tab Switcher ── */}
              <div className="px-8 pt-2 pb-6 border-b border-border">
                <div className="flex gap-3 p-1.5 bg-muted/50 rounded-2xl w-fit">
                  {(["individuals", "organizations"] as const).map((tab) => {
                    const isActive = activeTab === tab;
                    const Icon = tab === "individuals" ? User : Building2;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => switchTab(tab)}
                        className={`relative flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isActive
                            ? "text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="tab-pill"
                            className="absolute inset-0 bg-primary rounded-xl shadow-md"
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          />
                        )}
                        <span className="relative flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          {tab === "individuals" ? "Individuals" : "Organizations"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ── Animated Form Panel ── */}
              <div className="overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeTab}
                    initial={isGoingRight ? slideVariants.enterFromRight : slideVariants.enterFromLeft}
                    animate={slideVariants.center}
                    exit={isGoingRight ? slideVariants.exitToLeft : slideVariants.exitToRight}
                    transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
                    className="px-8 py-8"
                  >
                    {/* ══ INDIVIDUALS FORM ══════════════════════════════ */}
                    {activeTab === "individuals" && (
                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">

                          {/* Section A */}
                          <div>
                            <SectionHeader title="Section A — Programme Details" />
                            <div className="grid md:grid-cols-2 gap-5">
                              <FormField
                                control={form.control}
                                name="program"
                                render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Programme Name" id="program">
                                      <FormControl>
                                        <AnimatedSelect
                                          id="program"
                                          value={field.value}
                                          onValueChange={field.onChange}
                                          placeholder="Select a programme"
                                          options={[
                                            { value: "youth", label: "Youth Development" },
                                            { value: "student", label: "Student Development Programme (Core Focus)" },
                                            { value: "trainer", label: "Train-The-Trainer Programme" },
                                            { value: "workforce", label: "Digital Workforce Empowerment Programme" },
                                          ]}
                                        />
                                      </FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={form.control}
                                name="modeOfStudy"
                                render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Mode of Study" id="modeOfStudy">
                                      <FormControl>
                                        <AnimatedSelect
                                          id="modeOfStudy"
                                          value={field.value}
                                          onValueChange={field.onChange}
                                          placeholder="Select mode of study"
                                          options={[
                                            { value: "full-time", label: "Full-time" },
                                            { value: "part-time", label: "Part-time" },
                                            { value: "online", label: "Online" },
                                            { value: "blended", label: "Blended" },
                                          ]}
                                        />
                                      </FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )}
                              />
                            </div>
                          </div>

                          {/* Section B */}
                          <div>
                            <SectionHeader title="Section B — Personal Information" />
                            <div className="space-y-5">
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={form.control} name="fullName" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Full Names (as per ID)" id="fullName">
                                      <FormControl><Input id="fullName" placeholder="Enter your full names" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={form.control} name="lastName" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Last Name / Surname" id="lastName">
                                      <FormControl><Input id="lastName" placeholder="Enter your last name" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={form.control} name="idPassportNumber" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="ID / Passport Number" id="idPassportNumber">
                                      <FormControl><Input id="idPassportNumber" placeholder="Enter ID or passport number" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={form.control} name="dateOfBirth" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Date of Birth" id="dateOfBirth">
                                      <FormControl><Input id="dateOfBirth" type="date" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={form.control} name="gender" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Gender" id="gender">
                                      <FormControl>
                                        <AnimatedSelect
                                          id="gender"
                                          value={field.value}
                                          onValueChange={field.onChange}
                                          placeholder="Select gender"
                                          options={[
                                            { value: "male", label: "Male" },
                                            { value: "female", label: "Female" },
                                            { value: "other", label: "Other" },
                                            { value: "prefer-not-to-say", label: "Prefer not to say" },
                                          ]}
                                        />
                                      </FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={form.control} name="nationality" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Nationality" id="nationality">
                                      <FormControl><Input id="nationality" placeholder="e.g. Zimbabwean" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={form.control} name="race" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Population Group / Race" id="race">
                                      <FormControl>
                                        <AnimatedSelect
                                          id="race"
                                          value={field.value}
                                          onValueChange={field.onChange}
                                          placeholder="Select race/group"
                                          options={[
                                            { value: "african", label: "African" },
                                            { value: "coloured", label: "Coloured" },
                                            { value: "indian", label: "Indian" },
                                            { value: "white", label: "White" },
                                            { value: "other", label: "Other" },
                                            { value: "prefer-not-to-say", label: "Prefer not to say" },
                                          ]}
                                        />
                                      </FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                              <FormField control={form.control} name="homeAddress" render={({ field }) => (
                                <FormItem>
                                  <StyledField label="Home Address" id="homeAddress">
                                    <FormControl>
                                      <Textarea id="homeAddress" placeholder="Enter your full home address" rows={3} className={textareaClass} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </StyledField>
                                </FormItem>
                              )} />
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={form.control} name="phone" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Contact Number" id="phone">
                                      <FormControl><Input id="phone" type="tel" placeholder="+263 77X XXX XXXX" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={form.control} name="email" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Email Address" id="emailInd">
                                      <FormControl><Input id="emailInd" type="email" placeholder="you@example.com" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                              <div className="space-y-4">
                                <FormField control={form.control} name="hasDisability" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Do you have a disability?" id="hasDisability">
                                      <FormControl>
                                        <AnimatedSelect
                                          id="hasDisability"
                                          value={field.value}
                                          onValueChange={field.onChange}
                                          placeholder="Select option"
                                          options={[
                                            { value: "yes", label: "Yes" },
                                            { value: "no", label: "No" },
                                          ]}
                                        />
                                      </FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <AnimatePresence>
                                  {form.watch("hasDisability") === "yes" && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      transition={{ duration: 0.3 }}
                                    >
                                      <FormField control={form.control} name="disabilityDetails" render={({ field }) => (
                                        <FormItem>
                                          <StyledField label="Please describe your disability" id="disabilityDetails">
                                            <FormControl>
                                              <Textarea id="disabilityDetails" placeholder="Provide details about your disability..." className={textareaClass} {...field} />
                                            </FormControl>
                                            <FormMessage />
                                          </StyledField>
                                        </FormItem>
                                      )} />
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </div>
                          </div>

                          {/* Section C */}
                          <div>
                            <SectionHeader title="Section C — Academic History" />
                            <div className="space-y-5">
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={form.control} name="qualification" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Qualification" id="qualification">
                                      <FormControl>
                                        <AnimatedSelect
                                          id="qualification"
                                          value={field.value}
                                          onValueChange={field.onChange}
                                          placeholder="Select qualification"
                                          options={[
                                            { value: "olevel", label: "O'Level" },
                                            { value: "alevel", label: "A'Level" },
                                            { value: "other", label: "Other Qualifications" },
                                          ]}
                                        />
                                      </FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={form.control} name="institution" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Institution" id="institution">
                                      <FormControl><Input id="institution" placeholder="School / College name" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={form.control} name="yearCompleted" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Year Completed" id="yearCompleted">
                                      <FormControl><Input id="yearCompleted" placeholder="e.g. 2023" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={form.control} name="overallResult" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Result" id="overallResult">
                                      <FormControl><Input id="overallResult" placeholder="Overall result / average" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                            </div>
                          </div>

                          {/* Section D */}
                          <div>
                            <SectionHeader title="Section D — Employment History (if applicable)" />
                            <div className="space-y-5">
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={form.control} name="employer" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Employer" id="employer" optional>
                                      <FormControl><Input id="employer" placeholder="Company name" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={form.control} name="position" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Position" id="position" optional>
                                      <FormControl><Input id="position" placeholder="Your job title" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                              <FormField control={form.control} name="duration" render={({ field }) => (
                                <FormItem>
                                  <StyledField label="Duration" id="duration" optional>
                                    <FormControl><Input id="duration" placeholder="e.g. 2 years" className={inputClass} {...field} /></FormControl>
                                    <FormMessage />
                                  </StyledField>
                                </FormItem>
                              )} />
                            </div>
                          </div>

                          {/* Additional */}
                          <div>
                            <SectionHeader title="Additional Information" />
                            <FormField control={form.control} name="additionalInformation" render={({ field }) => (
                              <FormItem>
                                <StyledField label="Anything else you'd like us to know?" id="additionalInformation" optional>
                                  <FormControl>
                                    <Textarea id="additionalInformation" placeholder="Tell us about yourself..." rows={4} className={textareaClass} {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </StyledField>
                              </FormItem>
                            )} />
                          </div>

                          <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.98 }}>
                            <Button
                              type="submit"
                              disabled={isSubmitting}
                              className="w-full sm:w-auto bg-primary hover:bg-secondary hover:text-primary-foreground text-primary-foreground font-semibold px-10 h-12 rounded-xl flex items-center gap-2 text-base shadow-lg transition-all"
                            >
                              {isSubmitting ? (
                                <><div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> Submitting…</>
                              ) : (
                                <><Send className="w-4 h-4" /> Submit Application</>
                              )}
                            </Button>
                          </motion.div>
                        </form>
                      </Form>
                    )}

                    {/* ══ ORGANIZATIONS FORM ════════════════════════════ */}
                    {activeTab === "organizations" && (
                      <Form {...orgForm}>
                        <form onSubmit={orgForm.handleSubmit(onOrgSubmit)} className="space-y-10">

                          {/* Institution Details */}
                          <div>
                            <SectionHeader title="Institution Details" />
                            <div className="space-y-5">
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={orgForm.control} name="institutionName" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Institution Name" id="institutionName">
                                      <FormControl><Input id="institutionName" placeholder="Enter institution name" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={orgForm.control} name="institutionType" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Institution Type" id="institutionType">
                                      <FormControl>
                                        <AnimatedSelect
                                          id="institutionType"
                                          value={field.value}
                                          onValueChange={field.onChange}
                                          placeholder="Select type"
                                          options={[
                                            { value: "primary", label: "Primary School" },
                                            { value: "highschool", label: "High School" },
                                            { value: "private", label: "Private Company" },
                                            { value: "government", label: "Government Department" },
                                            { value: "ngo", label: "NGO / Non-Profit" },
                                            { value: "other", label: "Other" },
                                          ]}
                                        />
                                      </FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                              <div className="grid md:grid-cols-3 gap-5">
                                <FormField control={orgForm.control} name="registrationNumber" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Registration / License Number" id="registrationNumber">
                                      <FormControl><Input id="registrationNumber" placeholder="e.g. REG12345" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={orgForm.control} name="taxNumber" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Tax Number" id="taxNumber" optional>
                                      <FormControl><Input id="taxNumber" placeholder="If applicable" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={orgForm.control} name="industrySector" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Industry / Sector" id="industrySector">
                                      <FormControl><Input id="industrySector" placeholder="e.g. Education, Tech" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                            </div>
                          </div>

                          {/* Location Details */}
                          <div>
                            <SectionHeader title="Location Details" />
                            <div className="space-y-5">
                              <FormField control={orgForm.control} name="physicalAddress" render={({ field }) => (
                                <FormItem>
                                  <StyledField label="Physical Address" id="physicalAddress">
                                    <FormControl>
                                      <Textarea id="physicalAddress" placeholder="Enter full physical address" rows={2} className={textareaClass} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                  </StyledField>
                                </FormItem>
                              )} />
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={orgForm.control} name="cityProvinceCountry" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="City / Province / Country" id="cityProvinceCountry">
                                      <FormControl><Input id="cityProvinceCountry" placeholder="e.g. Harare, Zimbabwe" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={orgForm.control} name="gpsCoordinates" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="GPS Coordinates" id="gpsCoordinates" optional>
                                      <FormControl><Input id="gpsCoordinates" placeholder="e.g. -17.824858, 31.053028" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                            </div>
                          </div>

                          {/* Contact Information */}
                          <div>
                            <SectionHeader title="Contact Information" />
                            <div className="space-y-5">
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={orgForm.control} name="contactPersonFullName" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Main Contact Person (Full Name)" id="contactPersonFullName">
                                      <FormControl><Input id="contactPersonFullName" placeholder="Full name" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={orgForm.control} name="contactPersonPosition" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Position" id="contactPersonPosition">
                                      <FormControl><Input id="contactPersonPosition" placeholder="e.g. Principal, Director, HR" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                              <div className="grid md:grid-cols-2 gap-5">
                                <FormField control={orgForm.control} name="email" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Email Address" id="emailOrg">
                                      <FormControl><Input id="emailOrg" type="email" placeholder="Contact email" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                                <FormField control={orgForm.control} name="phone" render={({ field }) => (
                                  <FormItem>
                                    <StyledField label="Phone Number" id="phoneOrg">
                                      <FormControl><Input id="phoneOrg" type="tel" placeholder="Contact phone number" className={inputClass} {...field} /></FormControl>
                                      <FormMessage />
                                    </StyledField>
                                  </FormItem>
                                )} />
                              </div>
                            </div>
                          </div>

                          {/* Training Requirements */}
                          <div>
                            <SectionHeader title="Training Requirements" />
                            <div className="grid md:grid-cols-2 gap-5">
                              <FormField control={orgForm.control} name="program" render={({ field }) => (
                                <FormItem>
                                  <StyledField label="Programme" id="orgProgram">
                                    <FormControl>
                                      <AnimatedSelect
                                        id="orgProgram"
                                        value={field.value}
                                        onValueChange={field.onChange}
                                        placeholder="Select a programme"
                                        options={[
                                          { value: "youth", label: "Youth Development" },
                                          { value: "student", label: "Student Development Programme (Core Focus)" },
                                          { value: "trainer", label: "Train-The-Trainer Programme" },
                                          { value: "workforce", label: "Digital Workforce Empowerment Programme" },
                                        ]}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </StyledField>
                                </FormItem>
                              )} />
                              <FormField control={orgForm.control} name="numberOfTrainees" render={({ field }) => (
                                <FormItem>
                                  <StyledField label="Number of Trainees" id="numberOfTrainees">
                                    <FormControl><Input id="numberOfTrainees" placeholder="e.g. 25" className={inputClass} {...field} /></FormControl>
                                    <FormMessage />
                                  </StyledField>
                                </FormItem>
                              )} />
                            </div>
                          </div>

                          {/* Additional */}
                          <div>
                            <SectionHeader title="Additional Information" />
                            <FormField control={orgForm.control} name="additionalInformation" render={({ field }) => (
                              <FormItem>
                                <StyledField label="Anything else you'd like us to know?" id="orgAdditional" optional>
                                  <FormControl>
                                    <Textarea id="orgAdditional" placeholder="Provide any additional context or requirements..." rows={4} className={textareaClass} {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </StyledField>
                              </FormItem>
                            )} />
                          </div>

                          <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.98 }}>
                            <Button
                              type="submit"
                              disabled={isOrgSubmitting}
                              className="w-full sm:w-auto bg-primary hover:bg-secondary hover:text-primary-foreground text-primary-foreground font-semibold px-10 h-12 rounded-xl flex items-center gap-2 text-base shadow-lg transition-all"
                            >
                              {isOrgSubmitting ? (
                                <><div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> Submitting…</>
                              ) : (
                                <><Send className="w-4 h-4" /> Submit Organization Application</>
                              )}
                            </Button>
                          </motion.div>
                        </form>
                      </Form>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* ── Requirements ── */}
          <AccordionItem value="requirements" id="requirements" className="border border-border rounded-2xl overflow-hidden bg-card shadow-md">
            <AccordionTrigger className="px-8 py-6 text-xl font-display font-semibold hover:no-underline hover:bg-muted/30 transition-colors">
              <span className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-secondary" />
                </div>
                Requirements
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-8 pb-8 pt-2 space-y-6 text-muted-foreground">
              {[
                {
                  title: "General Requirements",
                  items: [
                    "Completed high school or any other certification",
                    "Mathematics proficiency (Grade C or above)",
                    "English language proficiency",
                    "Valid identification document",
                  ],
                },
                {
                  title: "Documents Required",
                  items: [
                    "Certified copies of academic transcripts",
                    "National ID or passport copy",
                    "Two passport-sized photographs",
                    "Proof of residence",
                    "Application fee receipt",
                  ],
                },
              ].map((section) => (
                <div key={section.title}>
                  <h4 className="font-semibold text-foreground mb-3">{section.title}</h4>
                  <ul className="space-y-2">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>

          {/* ── FAQs ── */}
          <AccordionItem value="faqs" id="faqs" className="border border-border rounded-2xl overflow-hidden bg-card shadow-md">
            <AccordionTrigger className="px-8 py-6 text-xl font-display font-semibold hover:no-underline hover:bg-muted/30 transition-colors">
              <span className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-accent" />
                </div>
                FAQs
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-8 pb-8 pt-2">
              <div className="space-y-4">
                {faqs.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="border-b border-border pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-start gap-2.5">
                      <ArrowRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm mb-1 text-foreground">{f.q}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                      </div>
                    </div>
                  </motion.div>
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
