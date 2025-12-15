"use server";

import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().regex(/^(\+212|0)([ \-_/]*)(\d[ \-_/]*){9}$/),
  company: z.string().min(2),
  projectType: z.string().min(1),
  budgetRange: z.string().min(1),
  message: z.string().min(10),
  newsletter: z.boolean().default(false),
  location: z.object({
    lat: z.number().optional(),
    lng: z.number().optional(),
  }).nullable().optional(),
  locale: z.string(),
  timestamp: z.string(),
});

export type ContactFormState = {
  success: boolean;
  message?: string;
  errors?: Record<string, string[]>;
};

export async function submitContactForm(data: any): Promise<ContactFormState> {
  console.log("Received contact form submission:", data);

  try {
    // Validate the data
    const validatedFields = contactFormSchema.safeParse(data);

    if (!validatedFields.success) {
      console.error("Validation failed:", validatedFields.error.flatten().fieldErrors);
      return {
        success: false,
        message: "Invalid fields",
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    const { name, email, projectType } = validatedFields.data;

    // Simulate network delay and processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Here you would typically:
    // 1. Send email to admin
    // 2. Send confirmation email to user
    // 3. Store in database (e.g., Supabase, Prisma)
    
    console.log(`Processing contact from ${name} (${email}) for ${projectType}`);

    // Return success
    return {
      success: true,
      message: "Message sent successfully!",
    };
  } catch (error) {
    console.error("Server submission error:", error);
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
