"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { useToast } from "@/hooks/use-toast";
import { enrollStudent } from "@/app/actions";
import { studentSchema } from "@/app/schemas";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

export function StudentEnrollmentForm() {
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
  
    const form = useForm<z.infer<typeof studentSchema>>({
      resolver: zodResolver(studentSchema),
      defaultValues: {
        name: "",
        parentPhone: "",
        parentEmail: "",
        grade: "",
        board: "",
        address: "",
        school: "",
        subjects: "",
      },
    });
  
    function onSubmit(values: z.infer<typeof studentSchema>) {
      startTransition(async () => {
        const result = await enrollStudent(values);
        if (result.success) {
          toast({
            title: "Success!",
            description: result.message,
          });
          form.reset();
        } else {
          toast({
            title: "Error",
            description: result.message,
            variant: "destructive",
          });
        }
      });
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel>Student's Full Name</FormLabel>
                            <FormControl>
                                <Input placeholder="Jane Smith" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="parentPhone"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Parent/Guardian Phone</FormLabel>
                            <FormControl>
                                <Input type="tel" placeholder="9876543210" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="parentEmail"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Parent/Guardian Email</FormLabel>
                            <FormControl>
                                <Input type="email" placeholder="parent@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Gender</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="grade"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Grade Level</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., 10th Grade" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="board"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Board</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., CBSE, State Board" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="school"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>School Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Delhi Public School" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel>Full Address</FormLabel>
                            <FormControl>
                                <Textarea rows={3} placeholder="Your complete address" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="subjects"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel>Subjects/Skills to Learn</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Physics, Calculus, Guitar" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit" disabled={isPending} className="w-full md:col-span-2">
                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Enroll Now
                </Button>
            </form>
        </Form>
    );
}
