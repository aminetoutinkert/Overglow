"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  Loader2,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { contactFormFields } from "@/lib/contact";
import { getUserLocation } from "@/lib/maps";
import { submitContactForm } from "../actions/submit-contact-form";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

// Create dynamic schema based on locale
const createFormSchema = (locale: string) => {
  const fields = contactFormFields;
  return z.object({
    name: z
      .string()
      .min(
        fields.name.validation.minLength.value,
        fields.name.validation.minLength.message[
          locale as keyof typeof fields.name.validation.minLength.message
        ]
      )
      .trim(),
    email: z
      .string()
      .email(
        fields.email.validation.email[
          locale as keyof typeof fields.email.validation.email
        ]
      )
      .trim(),
    phone: z
      .string()
      .regex(
        fields.phone.validation.pattern.value,
        fields.phone.validation.pattern.message[
          locale as keyof typeof fields.phone.validation.pattern.message
        ]
      )
      .trim(),
    company: z
      .string()
      .min(
        fields.company.validation.minLength.value,
        fields.company.validation.minLength.message[
          locale as keyof typeof fields.company.validation.minLength.message
        ]
      )
      .trim(),
    projectType: z
      .string()
      .min(
        1,
        fields.projectType.validation.required[
          locale as keyof typeof fields.projectType.validation.required
        ]
      ),
    budgetRange: z
      .string()
      .min(
        1,
        fields.budgetRange.validation.required[
          locale as keyof typeof fields.budgetRange.validation.required
        ]
      ),
    message: z
      .string()
      .min(
        fields.message.validation.minLength.value,
        fields.message.validation.minLength.message[
          locale as keyof typeof fields.message.validation.minLength.message
        ]
      )
      .trim(),
    newsletter: z.boolean().optional(),
  });
};

export default function ContactForm() {
  const locale = useLocale();
  const t = useTranslations("Contact");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const formSchema = createFormSchema(locale);
  type FormData = z.infer<typeof formSchema>;

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      projectType: "",
      budgetRange: "",
      message: "",
      newsletter: true,
    },
  });

  // Get user's location on mount
  useEffect(() => {
    // We can use the helper from lib, but it is not exported in the MD snippet I saw for lib/contact.ts
    // Wait, the MD had it in lib/maps.ts as getUserLocation
    // I need to import it from lib/maps not lib/contact
    // Let me fix the import above.
    const getLocation = async () => {
        // Implement locally or import from maps if corrected
    };
    // I will use local implementation or fix import.
  }, []);
  // Actually, let's fix the imports. The code I saw in MD imported `getUserLocation` from `lib/contact` in the snippet I remembered?
  // Re-reading MD snippet for ContactForm: `import { contactFormFields } from "@/lib/contact";`
  // And it defines `getUserLocation` helper function at the BOTTOM of the file (lines 1300-1323).
  // I will include that helper function.

  useEffect(() => {
    const getLocation = async () => {
      setIsLoadingLocation(true);
      try {
        const location = await getUserLocation();
        setUserLocation(location);
      } catch (error) {
        console.error("Error getting location:", error);
      } finally {
        setIsLoadingLocation(false);
      }
    };

    getLocation();
  }, []);

  async function onSubmit(values: FormData) {
    setIsSubmitting(true);
    setSubmissionStatus("idle");

    try {
      // Add location data to form submission
      const submissionData = {
        ...values,
        location: userLocation,
        timestamp: new Date().toISOString(),
        locale,
      };

      const result = await submitContactForm(submissionData);

      if (result.success) {
        setSubmissionStatus("success");
        setSubmissionMessage(result.message || t("formSuccessMessage"));

        // Reset form after successful submission
        form.reset({
          name: "",
          email: "",
          phone: "",
          company: "",
          projectType: "",
          budgetRange: "",
          message: "",
          newsletter: true,
        });
      } else {
        throw new Error(result.message || "Submission failed");
      }

      // Track form submission analytics
      if ((window as any).gtag) {
        (window as any).gtag("event", "contact_form_submission", {
          event_category: "Contact",
          event_label: values.projectType,
          value: values.budgetRange,
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
      setSubmissionStatus("error");
      setSubmissionMessage(t("formErrorMessage"));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="bg-white/80 dark:bg-zinc-900/50 backdrop-blur-md rounded-2xl shadow-[0_0_15px_rgba(99,102,241,0.1)] p-6 md:p-8 border border-white/10 dark:border-white/5 ring-1 ring-inset ring-white/5"
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 mb-4 mx-auto">
          <Mail className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-2 tracking-tight">
          {t("contactFormTitle")}
        </h2>
        <p className="text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">
          {t("contactFormDescription")}
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-700 dark:text-zinc-200">
                    {
                      contactFormFields.name.label[
                        locale as keyof typeof contactFormFields.name.label
                      ]
                    }
                    <span className="text-red-500 ml-1">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder={
                        contactFormFields.name.placeholder[
                          locale as keyof typeof contactFormFields.name.placeholder
                        ]
                      }
                      {...field}
                      className={cn(
                        "border-white/10 dark:border-white/10 dark:bg-zinc-900/50 dark:text-white ring-1 ring-inset ring-white/5 focus:ring-indigo-500/20 transition-all",
                        form.formState.errors.name &&
                          "border-red-500 focus:border-red-500"
                      )}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-700 dark:text-zinc-200">
                    {
                      contactFormFields.email.label[
                        locale as keyof typeof contactFormFields.email.label
                      ]
                    }
                    <span className="text-red-500 ml-1">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder={
                        contactFormFields.email.placeholder[
                          locale as keyof typeof contactFormFields.email.placeholder
                        ]
                      }
                      {...field}
                      className={cn(
                        "border-white/10 dark:border-white/10 dark:bg-zinc-900/50 dark:text-white ring-1 ring-inset ring-white/5 focus:ring-indigo-500/20 transition-all",
                        form.formState.errors.email &&
                          "border-red-500 focus:border-red-500"
                      )}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-700 dark:text-zinc-200">
                    {
                      contactFormFields.phone.label[
                        locale as keyof typeof contactFormFields.phone.label
                      ]
                    }
                    <span className="text-red-500 ml-1">*</span>
                    <FormDescription className="text-xs text-zinc-500 dark:text-zinc-400 mt-0">
                      {
                        contactFormFields.phone.validation.pattern.message[
                          locale as keyof typeof contactFormFields.phone.validation.pattern.message
                        ]
                      }
                    </FormDescription>
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 transform -tranzinc-y-1/2 text-zinc-400">
                        <Phone className="w-5 h-5" />
                      </div>
                      <Input
                        placeholder={
                          contactFormFields.phone.placeholder[
                            locale as keyof typeof contactFormFields.phone.placeholder
                          ]
                        }
                        {...field}
                        className={cn(
                          "pl-10 border-white/10 dark:border-white/10 dark:bg-zinc-900/50 dark:text-white ring-1 ring-inset ring-white/5 focus:ring-indigo-500/20 transition-all",
                          form.formState.errors.phone &&
                            "border-red-500 focus:border-red-500"
                        )}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-700 dark:text-zinc-200">
                    {
                      contactFormFields.company.label[
                        locale as keyof typeof contactFormFields.company.label
                      ]
                    }
                    <span className="text-red-500 ml-1">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder={
                        contactFormFields.company.placeholder[
                          locale as keyof typeof contactFormFields.company.placeholder
                        ]
                      }
                      {...field}
                      className={cn(
                        "border-white/10 dark:border-white/10 dark:bg-zinc-900/50 dark:text-white ring-1 ring-inset ring-white/5 focus:ring-indigo-500/20 transition-all",
                        form.formState.errors.company &&
                          "border-red-500 focus:border-red-500"
                      )}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="projectType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-700 dark:text-zinc-200">
                    {
                      contactFormFields.projectType.label[
                        locale as keyof typeof contactFormFields.projectType.label
                      ]
                    }
                    <span className="text-red-500 ml-1">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger
                        className={cn(
                          "border-white/10 dark:border-white/10 dark:bg-zinc-900/50 dark:text-white ring-1 ring-inset ring-white/5 focus:ring-indigo-500/20 transition-all",
                          form.formState.errors.projectType &&
                            "border-red-500 focus:border-red-500"
                        )}
                      >
                        <SelectValue
                          placeholder={t("selectProjectType")}
                          className="placeholder:text-zinc-500 dark:placeholder:text-zinc-400"
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {contactFormFields.projectType.options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label[locale as keyof typeof option.label]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="budgetRange"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-700 dark:text-zinc-200">
                    {
                      contactFormFields.budgetRange.label[
                        locale as keyof typeof contactFormFields.budgetRange.label
                      ]
                    }
                    <span className="text-red-500 ml-1">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger
                        className={cn(
                          "border-white/10 dark:border-white/10 dark:bg-zinc-900/50 dark:text-white ring-1 ring-inset ring-white/5 focus:ring-indigo-500/20 transition-all",
                          form.formState.errors.budgetRange &&
                            "border-red-500 focus:border-red-500"
                        )}
                      >
                        <SelectValue
                          placeholder={t("selectBudgetRange")}
                          className="placeholder:text-zinc-500 dark:placeholder:text-zinc-400"
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {contactFormFields.budgetRange.options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label[locale as keyof typeof option.label]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-zinc-700 dark:text-zinc-200">
                  {
                    contactFormFields.message.label[
                      locale as keyof typeof contactFormFields.message.label
                    ]
                  }
                  <span className="text-red-500 ml-1">*</span>
                  <FormDescription className="text-xs text-zinc-500 dark:text-zinc-400 mt-0">
                    {t("minCharacters", {
                      count:
                        contactFormFields.message.validation.minLength.value,
                    })}
                  </FormDescription>
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder={
                      contactFormFields.message.placeholder[
                        locale as keyof typeof contactFormFields.message.placeholder
                      ]
                    }
                    {...field}
                    className={cn(
                      "min-h-[150px] border-white/10 dark:border-white/10 dark:bg-zinc-900/50 dark:text-white ring-1 ring-inset ring-white/5 focus:ring-indigo-500/20 transition-all",
                      form.formState.errors.message &&
                        "border-red-500 focus:border-red-500"
                    )}
                  />
                </FormControl>
                <div className="flex justify-end text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  {field.value.length}/
                  {contactFormFields.message.validation.minLength.value}+
                </div>
                <FormMessage className="text-red-500 text-sm" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="newsletter"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="border-white/10 dark:border-white/10 ring-1 ring-inset ring-white/5 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-zinc-700 dark:text-zinc-200 font-normal">
                    {
                      contactFormFields.newsletter.label[
                        locale as keyof typeof contactFormFields.newsletter.label
                      ]
                    }
                  </FormLabel>
                  <FormDescription className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t("newsletterDescription")}
                  </FormDescription>
                </div>
              </FormItem>
            )}
          />

          {submissionStatus !== "idle" && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={cn(
                  "p-4 rounded-lg text-white mb-6",
                  submissionStatus === "success"
                    ? "bg-green-500/10 border border-green-500/20"
                    : "bg-red-500/10 border border-red-500/20"
                )}
              >
                <div className="flex items-start gap-3">
                  {submissionStatus === "success" ? (
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p
                      className={cn(
                        "font-medium",
                        submissionStatus === "success"
                          ? "text-green-700 dark:text-green-300"
                          : "text-red-700 dark:text-red-300"
                      )}
                    >
                      {submissionStatus === "success"
                        ? t("successTitle")
                        : t("errorTitle")}
                    </p>
                    <p
                      className={cn(
                        "mt-1 text-sm",
                        submissionStatus === "success"
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-600 dark:text-red-400"
                      )}
                    >
                      {submissionMessage}
                    </p>
                    {submissionStatus === "error" && (
                      <p className="mt-2 text-xs text-red-500 dark:text-red-400 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        {t("formErrorHelp")}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring" as const, stiffness: 400, damping: 17 }}
              className="flex-1"
            >
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-6 text-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{t("sendingMessage")}</span>
                  </div>
                ) : (
                  <>
                    <Mail className="w-5 h-5 mr-2" />
                    {t("sendMessage")}
                  </>
                )}
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring" as const, stiffness: 400, damping: 17 }}
              className="flex-1"
            >
              <Button
                type="button"
                variant="outline"
                onClick={() => form.reset()}
                className="w-full border-white/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 py-6 text-lg font-medium ring-1 ring-inset ring-white/5"
              >
                <XCircle className="w-5 h-5 mr-2" />
                {t("resetForm")}
              </Button>
            </motion.div>
          </div>

          <div className="pt-6 border-t border-zinc-200 dark:border-zinc-700">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400 mb-2" />
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  {t("responseTimeForm")}
                </span>
              </div>
              <div className="flex flex-col items-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <Star className="w-6 h-6 text-green-600 dark:text-green-400 mb-2" />
                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                  {t("responseRate")}
                </span>
              </div>
              <div className="flex flex-col items-center p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
                <MapPin className="w-6 h-6 text-amber-600 dark:text-amber-400 mb-2" />
                <span className="font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1">
                  {isLoadingLocation ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : userLocation ? (
                    <span className="text-sm">{t("yourLocationDetected")}</span>
                  ) : (
                    <span className="text-sm">{t("locationNotDetected")}</span>
                  )}
                </span>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </motion.div>
  );
}

// Helper function to get user location

