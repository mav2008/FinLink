import OnboardingHeader from "@/app/components/onboarding/onboardingHeader";
import ProgressIndicator from "@/app/components/onboarding/progressIndicator";
import { ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Kyc() {
  return (
    // FIX 1: Rigid viewport tracking to stop any canvas vibration or horizontal scrolling
    <div className="w-full min-h-screen bg-white overflow-x-hidden flex flex-col">
      <OnboardingHeader />

      {/* FIX 2: Swapped the broken gap scale out for fluid vertical space distribution */}
      <main className="flex-1 flex flex-col items-center w-full mt-4 px-4 pb-8 justify-between">

        {/* Top/Middle content container block restricted properly for perfect alignment */}
        <div className="w-full  flex flex-col items-center flex-1">

          <div className="w-full flex justify-center mt-2">
            <ProgressIndicator currentStep={1} />
          </div>

          {/* FIX 3: Added 'text-center' and 'w-full' to ensure text items snap to the true center axis */}
          <div className="flex flex-col items-center text-center gap-2 px-4 mt-6 w-full">
            <h1 className="text-3xl md:text-4xl font-bold text-black">Let&apos;s verify you</h1>
            <p className="text-gray-500 font-medium leading-relaxed">
              We need to confirm that you are a real person to keep your account secure
            </p>

            {/* Safe banner notice block scaled to fluidly sit inside the container */}
            <div className="bg-indigo-100 mt-8 flex items-center rounded-sm p-4 w-full md:max-w-xl gap-3 text-left">
              <ShieldCheck className="w-6 h-6 text-indigo-500 flex-shrink-0" />
              <p className="text-indigo-500 text-sm font-medium">This process is safe and takes only a few minutes.</p>
            </div>
          </div>

        </div>

        {/* FIX 4: Pinned the continue button safely to the phone glass bottom margin with w-full */}
        <div className="w-full max-w-md px-4 mt-auto pt-8">
          <Link
            href="/onboarding/personal-information"
            className="bg-indigo-500 py-3 flex items-center justify-center text-white rounded-sm w-full font-medium hover:bg-indigo-600 transition"
          >
            <span>Continue</span>
            <ArrowRight aria-hidden="true" className="w-5 h-4 ml-1 text-white" />
          </Link>
        </div>

      </main>
    </div>
  );
}
