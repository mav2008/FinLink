import OnboardingHeader from "@/app/components/onboarding/onboardingHeader";
import ProgressIndicator from "@/app/components/onboarding/progressIndicator";
import { ArrowRight, Check,  } from "lucide-react";
import Link from "next/link";

export default function Success() {
  return (
    <div>
      <OnboardingHeader />
      <main className="flex flex-col items-center min-h-screen">
        <div className="mt-8 flex flex-col items-center justify-between flex-1 w-full max-w-sm mx-auto px-6 pb-40">
        <div className="flex flex-col  w-full">
          <ProgressIndicator currentStep={5} />
</div>
          {/* consistent centered column wrapper, matching every other step page */}
          <div className="flex flex-col items-center gap-6 px-6 mt-4 max-w-sm mx-auto">

            {/* celebratory icon */}
            <div className="relative flex items-center justify-center w-48 h-48 sm:w-64 sm:h-64">
              <div className="absolute w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-emerald-500/10 animate-pulse"></div>
              <div className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-emerald-500/20"></div>
              <div className="relative z-10 flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="absolute top-8 left-12 w-2 h-2 rounded-full bg-emerald-400 opacity-60 animate-bounce"></div>
              <div className="absolute top-12 right-12 w-3 h-1.5 rounded-full bg-emerald-400 opacity-70 rotate-45"></div>
              <div className="absolute bottom-10 left-16 w-2 h-3 rounded-full bg-emerald-400 opacity-50 -rotate-12"></div>
              <div className="absolute bottom-12 right-14 w-2 h-2 rounded-full bg-emerald-400 opacity-60 animate-ping"></div>
            </div>

            {/* heading + subheading */}
            <div className="flex flex-col items-center gap-2 text-center">
              <h1 className="font-bold text-3xl sm:text-4xl">You are all set!</h1>
              <p className="text-gray-500 font-medium">Your account has been successfully verified. Welcome to FinLink.</p>
            </div>

            {/* checklist */}
            <div className="flex flex-col gap-3 w-full">
              {["Identity verified", "Account activated", "Ready to start banking"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full flex items-center justify-center bg-green-500 shrink-0">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <p className="text-gray-700 text-sm">{item}</p>
                </div>
              ))}
            </div>

            {/* CTA */}

            <Link href="/wallet" className="bg-indigo-500 px-10 sm:px-10 py-3 flex items-center  mt-8 justify-center gap-2 text-white rounded-sm w-full">
              <p>Go to Dashboard</p>
              <ArrowRight aria-hidden="true" className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}