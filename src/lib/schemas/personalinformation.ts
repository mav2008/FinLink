import { z } from "zod"





export const personalIinfoSchema = z.object({
  fullName: z.string().min(4, "Full name is requried"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid 10-digit phone number").max(10, "Enter a valid 10-digit phone number"),
  dateofBirth:z.string().min(1, "Date of birth is required").
  refine((dateString) => {
    const dob = new Date(dateString)
    const today = new Date()

    let age = today.getFullYear() - dob.getFullYear()
    const monthDiff = today.getMonth() - dob.getMonth()

    if(monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())){
      age--
    }
    return age >=18
  },{message: "you must be at least 18 years old to open a financial account",
  }),
})

export type PersonalInfoFormData = z.infer<typeof personalIinfoSchema>