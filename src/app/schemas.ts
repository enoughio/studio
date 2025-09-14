import { z } from "zod";

export const tutorSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  subjects: z.string().min(2, "Please list at least one subject."),
  experience: z.string().min(10, "Please describe your experience (min 10 characters)."),
});

export const studentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  grade: z.string().min(1, "Please enter a grade level."),
  subjects: z.string().min(2, "Please list at least one subject."),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});
