"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import OnboardingHeader from "@/app/components/onboarding/onboardingHeader";
import ProgressIndicator from "@/app/components/onboarding/progressIndicator";
import { Fingerprint, Globe, Landmark, UploadCloud, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useOnboarding } from "@/app/components/context/onboardingContext";

export default function Identity() {
  const idTypes = [
    { label: "NIN", icon: Fingerprint },
    { label: "BVN", icon: Landmark },
    { label: "Passport", icon: Globe },
  ];

  const [selectedIdType, setSelectedIdType] = useState<string | null>(null);
  const idFieldConfig: Record<string, { label: string; placeholder: string }> = {
    NIN: { label: "NIN Number", placeholder: "1234 5678 9012" },
    BVN: { label: "BVN Number", placeholder: "2234 5678 9012" },
  };

  const [fileName, setFileName] = useState<string | null>(null);
  const [idNumber, setIdNumber] = useState<string>("");

  const isFormValid =
    selectedIdType === "Passport"
      ? fileName !== null
      : selectedIdType !== null && (fileName !== null || idNumber.trim().length > 0);

  const router = useRouter();

const { setDraft } = useOnboarding()


  return (
    // FIX 1: Enforced overall canvas safety across screens
    <div className="w-full min-h-screen bg-white overflow-x-hidden">
      <OnboardingHeader />

      <main className="flex-1 flex flex-col items-center w-full mt-4 px-4 pb-8">
        {/* FIX 2: Wrapped layout controls neatly so Progress bar expands full track on desktop */}
        <div className="mt-2 w-full max-w-md flex flex-col items-center">
          <div className="w-full flex justify-center  px-4 sm:px-8">
          <div className="w-full max-w-2xl md:max-w-xl">
          <ProgressIndicator currentStep={3} />
          </div>
          </div>
          <div className="flex flex-col items-center text-center gap-2 px-2 mt-6 w-full">
            <h1 className="text-3xl md:text-4xl font-bold text-black">Verify your identity</h1>
            <p className="text-gray-500 font-medium">We need your government issued ID to comply with security regulations.</p>
          </div>

          <section className="flex flex-col gap-40 sm:gap-10 justify-center items-center w-full mt-6">

<div className="flex flex-col w-full ">

            <div className="w-full">
              <p className="text-left text-black font-bold text-sm mb-2">Select ID type</p>

              {/* FIX 3: Replaced bad w-25 sizing with clean grid system mapping */}
              <div className="grid grid-cols-3 gap-3 w-full">
                {idTypes.map(({ label, icon: Icon }) => {
                  const isSelected = selectedIdType === label;
                  return (
                    <button
                    type="button"
                      key={label}
                      onClick={() => {
                        setSelectedIdType(label);
                        setDraft((prev) => ({
                          ...prev,
                          identityType: label,
                        }));
                      }}
                      className={`py-4 flex flex-col items-center justify-center rounded-sm border-2 transition ${isSelected ? "text-indigo-500 border-indigo-500 bg-indigo-100" : "border-gray-200 bg-white text-gray-600 hover:border-indigo-300"}`}
                    >
                      <Icon className="w-8 h-8 mb-1 flex-shrink-0" />
                      <p className="font-bold text-sm sm:text-base text-black">{label}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FIX 4: Changed broken w-100 to functional w-full wrapper styling */}
            {(selectedIdType === "NIN" || selectedIdType === "BVN") && (
              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="idNumber" className="text-black text-left text-sm font-medium">{idFieldConfig[selectedIdType].label}</label>
                <input
                  type="text"
                  inputMode="numeric"
                  id="idNumber"
                  placeholder={idFieldConfig[selectedIdType].placeholder}
                  value={idNumber}
                  onChange={(e) => {
                    setIdNumber(e.target.value);
                    setDraft((prev) => ({
                      ...prev,
                      identityNumber: e.target.value,
                    }));
                  }}
                  className="placeholder:text-gray-400 placeholder:text-sm w-full text-black rounded-sm px-3 py-2.5 text-sm focus:outline-none bg-white border-gray-200 border-2 focus:border-indigo-400"
                />
              </div>
            )}

            {/* FIX 5: Standardized text boundaries on upload cards to block overflow scroll errors */}
            <div className="w-full">
              <p className="text-black text-left text-sm font-medium mb-2">Upload ID Document</p>
              <label htmlFor="idDocument" className="w-full rounded-sm flex p-5 gap-2 flex-col items-center text-center border-2 border-dashed border-gray-200 cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/50 transition">
                <UploadCloud className="w-8 h-8 text-indigo-500 mb-1" />
                <p className="text-xs sm:text-sm text-gray-600 px-2 leading-relaxed">
                  {fileName ? (
                    <span className="text-indigo-500 font-semibold">{fileName} selected</span>
                  ) : (
                    <span>
                      <span className="text-indigo-500 font-semibold">Tap to upload</span> or drag and drop JPG, PNG or PDF (Max 5MB)
                    </span>
                  )}
                </p>
                <input type="file" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)} id="idDocument" accept=".jpeg,.png,.jpg,.pdf" className="hidden" />
              </label>
            </div>
              </div>


            {/* FIX 6: Fluid buttons with w-1/2 instead of strict px padding breaking layout blocks */}
            <div className="flex items-center gap-4 w-full mt-6 justify-center">
              <Link href="/onboarding/personal-information" className="bg-white border-gray-200 border-2 py-3 flex items-center justify-center text-black rounded-sm w-1/2 font-medium">
                <ArrowLeft className="w-5 h-4 mr-1 text-black" />
                <span>Back</span>
              </Link>

              <button
                type="button"
                disabled={!isFormValid}
                onClick={() => router.push("/onboarding/verification")}
                className={`py-3 flex items-center justify-center text-white rounded-sm w-1/2 font-medium ${isFormValid ? "bg-indigo-500 hover:bg-indigo-600" : "bg-gray-300 cursor-not-allowed"}`}
              >
                <span>Continue</span>
                <ArrowRight className="w-5 h-4 ml-1 text-white" />
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
