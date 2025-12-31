"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
  MessageSquare,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useTranslation } from "@/hooks";
import { contactFormSchema, type ContactFormData } from "@/lib/validations";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/lib/animations";

export function Contact() {
  const { t, language } = useTranslation();
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      preferredContactMethod: "call" as const,
      propertyType: "residential" as const,
      propertyAddress: "",
      projectTypes: [] as ("new_siding_installation" | "siding_repair" | "siding_replacement" | "inspection_assessment" | "general_contracting" | "other")[],
      sidingMaterials: [] as ("vinyl_standard" | "vinyl_premium_insulated" | "fiber_cement" | "wood" | "metal" | "not_sure")[],
      squareFootage: "",
      timeline: "1_3_months" as const,
      projectDescription: "",
      preferredLanguage: (language === "es" ? "es" : "en") as "en" | "es",
      bestTimeToContact: "",
      website: "", // Honeypot
    },
  });

  const onSubmit = async (data: unknown) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus("success");
        form.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === "success") {
    return (
      <section id="contact" className="py-20 md:py-32 bg-primary-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-xl mx-auto text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-forest-green/10 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-forest-green" />
            </div>
            <h2 className="text-3xl font-bold text-primary-text mb-4">
              {t.contact.success.title}
            </h2>
            <p className="text-secondary-text mb-8">
              {t.contact.success.message}
            </p>
            <Button onClick={() => setSubmitStatus("idle")}>
              Submit Another Request
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-primary-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-deep-blue/5 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Badge className="mb-4 bg-forest-green/10 text-forest-green border-forest-green/20">
            Get Started
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text mb-4">
            {t.contact.title}
          </h2>
          <p className="text-lg text-secondary-text max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            className="lg:col-span-1"
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Card className="bg-deep-blue text-white border-none h-full">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
                <p className="text-white/80 mb-8">
                  Ready to discuss your project? Reach out and let&apos;s talk about
                  how we can bring our family&apos;s expertise to your home.
                </p>

                <div className="space-y-6">
                  <ContactItem
                    icon={<Phone className="w-5 h-5" />}
                    label="Call Us"
                    value="(317) 555-0123"
                    href="tel:+13175550123"
                  />
                  <ContactItem
                    icon={<Mail className="w-5 h-5" />}
                    label="Email"
                    value="info@gerardosconstruction.com"
                    href="mailto:info@gerardosconstruction.com"
                  />
                  <ContactItem
                    icon={<MapPin className="w-5 h-5" />}
                    label="Service Area"
                    value="Indianapolis & Surrounding Areas"
                  />
                  <ContactItem
                    icon={<Clock className="w-5 h-5" />}
                    label="Hours"
                    value="Mon-Sat: 7AM - 6PM"
                  />
                </div>

                <div className="mt-8 pt-8 border-t border-white/20">
                  <Badge className="bg-construction-orange text-white border-none">
                    Se Habla Español
                  </Badge>
                  <p className="text-white/70 text-sm mt-3">
                    Comfortable communication in your preferred language
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Card className="shadow-xl">
              <CardContent className="p-6 md:p-8">
                {submitStatus === "error" && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="font-medium text-red-800">{t.contact.error.title}</p>
                      <p className="text-sm text-red-600">{t.contact.error.message}</p>
                    </div>
                  </div>
                )}

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Honeypot field - hidden */}
                    <input
                      type="text"
                      {...form.register("website")}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    {/* Basic Info */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.contact.form.fullName} *</FormLabel>
                            <FormControl>
                              <Input placeholder="John Smith" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.contact.form.phone} *</FormLabel>
                            <FormControl>
                              <Input placeholder="(317) 555-0123" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.contact.form.email} *</FormLabel>
                            <FormControl>
                              <Input placeholder="john@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="preferredContactMethod"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.contact.form.preferredContact}</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="call">{t.contact.options.contactMethod.call}</SelectItem>
                                <SelectItem value="text">{t.contact.options.contactMethod.text}</SelectItem>
                                <SelectItem value="email">{t.contact.options.contactMethod.email}</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Property Info */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="propertyType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.contact.form.propertyType} *</FormLabel>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                className="flex gap-4"
                              >
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="residential" id="residential" />
                                  <Label htmlFor="residential">{t.contact.options.propertyType.residential}</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="commercial" id="commercial" />
                                  <Label htmlFor="commercial">{t.contact.options.propertyType.commercial}</Label>
                                </div>
                              </RadioGroup>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="timeline"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.contact.form.timeline} *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="asap">{t.contact.options.timeline.asap}</SelectItem>
                                <SelectItem value="within_1_month">{t.contact.options.timeline.within_1_month}</SelectItem>
                                <SelectItem value="1_3_months">{t.contact.options.timeline["1_3_months"]}</SelectItem>
                                <SelectItem value="3_6_months">{t.contact.options.timeline["3_6_months"]}</SelectItem>
                                <SelectItem value="6_plus_months">{t.contact.options.timeline["6_plus_months"]}</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Project Types */}
                    <FormField
                      control={form.control}
                      name="projectTypes"
                      render={() => (
                        <FormItem>
                          <FormLabel>{t.contact.form.projectType} *</FormLabel>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {(["new_siding_installation", "siding_repair", "siding_replacement", "inspection_assessment", "general_contracting", "other"] as const).map((type) => (
                              <FormField
                                key={type}
                                control={form.control}
                                name="projectTypes"
                                render={({ field }) => (
                                  <FormItem className="flex items-center space-x-2">
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(type)}
                                        onCheckedChange={(checked) => {
                                          const updated = checked
                                            ? [...(field.value || []), type]
                                            : field.value?.filter((v) => v !== type) || [];
                                          field.onChange(updated);
                                        }}
                                      />
                                    </FormControl>
                                    <Label className="text-sm font-normal cursor-pointer">
                                      {t.contact.options.projectType[type]}
                                    </Label>
                                  </FormItem>
                                )}
                              />
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Project Description */}
                    <FormField
                      control={form.control}
                      name="projectDescription"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.contact.form.projectDescription}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about your project..."
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-construction-orange hover:bg-construction-orange/90"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          {t.contact.form.submitting}
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          {t.contact.form.submit}
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-white/60 text-sm">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block hover:opacity-80 transition-opacity">
        {content}
      </a>
    );
  }

  return content;
}
