"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { personalIinfoSchema, PersonalInfoFormData } from "@/lib/schemas/personalinformation";

import OnboardingHeader from "@/app/components/onboarding/onboardingHeader";
import ProgressIndicator from "@/app/components/onboarding/progressIndicator";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOnboarding } from "@/app/components/context/onboardingContext";

export default function Personalinfo()
 {  
  const { setDraft } = useOnboarding();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalIinfoSchema),

  });

 

const onSubmit = (data: PersonalInfoFormData ) => {
setDraft(prev => ({ ...prev, fullName: data.fullName, email: data.email, phone: data.phone, dateofBirth: data.dob }));
router.push("/onboarding/identity");
};

const formatDobInput = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
};

  return (

    <div className="w-full min-h-screen bg-white overflow-x-hidden flex flex-col">
      <OnboardingHeader />

      <main className="flex-1 flex flex-col items-center w-full mt-4 px-4 pb-8">
        {/* FIX 2: Removed limiting parent constraints so the horizontal track spans fully on desktop */}
        <div className="w-full flex justify-center  px-4 sm:px-8">
          <div className="w-full max-w-2xl md:max-w-xl">
          <ProgressIndicator currentStep={2} />
          </div>
                </div>


        <div className="flex flex-col items-center text-center gap-2 px-6 mt-6">
          <h1 className="text-3xl md:text-4xl font-bold text-black">Tell us about yourself</h1>
          <p className="text-gray-500 font-medium">This information helps us create your account</p>
        </div>

        {/* FIX 1: Form now stretches full width on mobile (w-full) but constrains beautifully on desktop (md:max-w-3xl) */}
        <form onSubmit={handleSubmit(onSubmit)} className="w-full md:max-w-3xl flex-1 flex flex-col justify-between items-center mt-6">


          <div className="flex flex-col gap-2  w-full">

            {/* ROW 1 */}
            <div className="flex flex-col md:flex-row gap-4 px-6 py-2 w-full">
              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="FN" className="text-black text-left text-sm font-medium">Full Name</label>
                <input
                  type="text"
                  id="FN"
                  placeholder="John mark"
                  {...register("fullName")}
                  className="placeholder:text-gray-400 placeholder:text-sm w-full text-black rounded-sm px-3 py-2.5 text-sm focus:outline-none bg-white border-gray-200 border-2 focus:border-indigo-400"
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-0.5">{errors.fullName.message}</p>}
              </div>

              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="email" className="text-black text-left text-sm font-medium">Email Address</label>
                <input
                  type="text"
                  id="email"
                  placeholder="john.mark@example.com"
                  {...register("email")}
                  className="placeholder:text-gray-400 placeholder:text-sm w-full text-black rounded-sm px-3 py-2.5 text-sm focus:outline-none bg-white border-gray-200 border-2 focus:border-indigo-400"
                />
                {errors.email && <p className="text-red-500 text-sm mt-0.5">{errors.email.message}</p>}
              </div>
            </div>

            {/* ROW 2 */}
            <div className="flex flex-col md:flex-row gap-4 px-6 py-2 w-full">
              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="phn" className="text-black text-left text-sm font-medium">Phone Number</label>
                <input
                  type="text"
                  inputMode="numeric"
                  minLength={10}
                  id="phn"
                  placeholder="8012345678"
                  {...register("phone")}
                  maxLength={10}
                  className="placeholder:text-gray-400 placeholder:text-sm w-full text-black rounded-sm px-3 py-2.5 text-sm focus:outline-none bg-white border-gray-200 border-2 focus:border-indigo-400"
                  />
                {errors.phone && <p className="text-red-500 text-sm mt-0.5">{errors.phone.message}</p>}
              </div>

 <div className="flex flex-col gap-2 w-full">
                <label htmlFor="dob" className="text-black text-left text-sm font-medium">Phone Number</label>
              <input
  type="text"
  id="dob"
  inputMode="numeric"
  placeholder="DD/MM/YYYY"
  maxLength={10}
  {...register("dob", {
    onChange: (e) => {
      e.target.value = formatDobInput(e.target.value);
    },
  })}
  className="w-full px-3 py-2.5 border border-gray-200 rounded-sm text-sm text-gray-700 focus:outline-none focus:border-indigo-500"
/>
{errors.dob && (
  <p className="text-red-500 text-sm mt-0.5">
    {errors.dob.message}
  </p>
)}

            </div>

          </div>

          {/* BUTTON CONTAINER */}
          <div className="flex flex-row items-center gap-4 mt-auto pt-8 px-6 w-full justify-center">
            <Link href="/onboarding/kyc" className="bg-white border-indigo-500 border-2 py-3 flex items-center justify-center text-black rounded-sm w-1/2 font-medium transition hover:bg-gray-50">
              <ArrowLeft className="w-5 h-4 mr-1 text-black" />
              <span>Back</span>
            </Link>

            <button type="submit" className="bg-indigo-500 py-3 flex items-center justify-center text-white rounded-sm w-1/2 font-medium transition hover:bg-indigo-600">
              <span>Continue</span>
              <ArrowRight className="w-5 h-4 ml-1 text-white" />
            </button>
               </div>
</div>
        </form>


      </main>
    </div>
  );
}
