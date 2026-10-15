"use client"
import { createContext, useContext, useState, useEffect } from "react";

export const OnboardingContext = createContext<{
  draft: OnboardingDraft;
  setDraft: React.Dispatch<React.SetStateAction<OnboardingDraft>>;
} | undefined>(undefined);

export type OnboardingDraft = {
  fullName: string,
  email:string,
  phone:string,
  dateofBirth:string,
  identityType?: string,       // e.g. "NIN" | "BVN" | "Passport"
  identityNumber?: string;
}
export function OnboardingProvider({children}:{children: React.ReactNode}){
  const[draft, setDraft]=useState<OnboardingDraft>({
  fullName:"",
  email:"",
  phone:"",
  dateofBirth:"",
    identityType: undefined,
  identityNumber: undefined,
})
useEffect(() => {
  console.log("Onboarding draft changed:", draft);
}, [draft]);
return (
<OnboardingContext.Provider value={{ draft, setDraft }}>
{children}
</OnboardingContext.Provider>
);
}
export function useOnboarding() {
const ctx = useContext(OnboardingContext);
if (!ctx) {
throw new Error("useOnboarding must be used within an OnboardingProvider");
}
return ctx;
}