"use server";

import { z } from "zod";
import { tutorSchema, studentSchema, contactSchema } from "@/app/schemas";

export async function registerTutor(values: z.infer<typeof tutorSchema>) {
  try {
    // This is where you would integrate with an API, like Google Sheets.
    // We are just logging it to the console for this example.
    console.log("New Tutor Registration:", values);
    
    return { success: true, message: "Thank you for registering! We will be in touch shortly." };
  } catch (error) {
    console.error("Tutor registration error:", error);
    return { success: false, message: "An unexpected error occurred. Please try again." };
  }
}

export async function enrollStudent(values: z.infer<typeof studentSchema>) {
    try {
      console.log("New Student Enrollment:", values);
      return { success: true, message: "Thank you for enrolling! We will match you with a tutor soon." };
    } catch (error) {
      console.error("Student enrollment error:", error);
      return { success: false, message: "An unexpected error occurred. Please try again." };
    }
}
  
export async function sendContactMessage(values: z.infer<typeof contactSchema>) {
    try {
      console.log("New Contact Message:", values);
      return { success: true, message: "Your message has been sent successfully!" };
    } catch (error) {
      console.error("Contact form error:", error);
      return { success: false, message: "An unexpected error occurred. Please try again." };
    }
}
