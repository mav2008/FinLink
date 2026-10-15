
import { LockKeyholeIcon,  } from "lucide-react"



export default function OnboardingHeader(){
return(
  <header className=" sticky top-0 z-15 border-b bg-indigo-50">
    <div className="flex items-center justify-between px-4 py-3">
      <span className="text-black font-bold">FinLink</span>
      <div className="flex items-start gap-2">
        <LockKeyholeIcon className="w-4 h-4 text-black mt-1" />
      <span className="text-black" aria-label="Secure onboarding">Secure Onboarding</span>
      </div>
    </div>
  </header>
)
}