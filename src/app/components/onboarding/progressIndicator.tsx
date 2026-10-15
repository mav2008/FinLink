import { Check } from "lucide-react";


type ProgressIndicatorProps = {
  currentStep: number;
  // totalSteps: number;
  // stepName: string;
}
export default function  ProgressIndicator({
  currentStep,
  // totalSteps,
  // stepNamee,
}: ProgressIndicatorProps){
  const steps = [
    "KYC", "Personal Information", "Identity","Verification", "Success",
  ]
  const totalsteps = steps.length;
  const stepName = steps[currentStep - 1]
  const isValidStep = currentStep >= 1 && currentStep <= totalsteps;
  if (!isValidStep) {
  throw new Error(`Invalid currentStep: ${currentStep}. Must be between 1 and ${totalsteps}.`);
}
  // map nesting for dynamic step logic
  return(
    <div className="flex flex-col items-center gap-4 p-6 w-full  max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
      <ol aria-label="on-boarding progress" className="flex items-center  w-full self-stretch">
    { steps.map((step, index) =>{
    const stepNumber = index + 1
    const isCompleted = stepNumber < currentStep
    const isCurrent = stepNumber === currentStep
    const isUpcoming = !isCompleted && !isCurrent
    const hasConnector = stepNumber < totalsteps

return(
  <li key={step} aria-current={isCurrent ? "step" : undefined} className="flex items-center flex-1 justify-between ">

   <div className={`h-7 w-7 sm:h-12 sm:w-12  rounded-full flex items-center justify-center text-xs sm:text-lg font-medium
  ${isUpcoming ? "bg-white border border-gray-300 text-gray-500" : "bg-indigo-600 text-white"}`}>
  {isCompleted ? <Check className="w-3.5 h-3.5 sm:w-8 sm:h-8" /> : stepNumber}
</div>
{hasConnector && (
      <div aria-hidden="true" className={`h-0.5 flex-1  ${isCompleted ? "bg-indigo-600": "bg-gray-300"}`} />
    )}

    </li>
     )
     }) }
     </ol>
      <div className="w-full text-center mt-4 px-2">
  <p className="text-sm font-normal leading-relaxed text-gray-900">
  <span className="text-gray-900 font-semibold"> {stepName}</span>{""}— Step {currentStep} of {totalsteps}</p>
</div>
</div>
  )}
