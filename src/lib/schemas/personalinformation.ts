import { z } from "zod"





export const personalIinfoSchema = z.object({
  fullName: z.string().min(4, "Full name is requried"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid 10-digit phone number").max(10, "Enter a valid 10-digit phone number"),
 dob: z
  .string()
  .min(1, "Date of birth is required")
  .regex(/^\d{2}\/\d{2}\/\d{4}$/, "Enter date as DD/MM/YYYY")
  .refine((dateString) => {
    const [day, month, year] = dateString.split("/").map(Number);
    const dob = new Date(year, month - 1, day);

    // Reject fake calendar dates like 31/02/2000
    if (
      dob.getFullYear() !== year ||
      dob.getMonth() !== month - 1 ||
      dob.getDate() !== day
    ) {
      return false;
    }

    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age--;
    }

    return age >= 18;
  }, {
    message: "You must be at least 18 years old to open a financial account",
  }),
})

export type PersonalInfoFormData = z.infer<typeof personalIinfoSchema>