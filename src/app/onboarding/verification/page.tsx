"use client"

import { useRouter } from "next/navigation";
import { useRef, useState,useEffect } from "react";
import OnboardingHeader from "@/app/components/onboarding/onboardingHeader";
import ProgressIndicator from "@/app/components/onboarding/progressIndicator";
import { LockKeyhole, MessageSquareCode,ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link"


export default function  Verification(){
  const [otp, setOtp] = useState<string[]>(["","","","","",""])
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const [secondsLeft, setSecondsList] = useState(28)
  useEffect(() => {
    if(secondsLeft <= 0) return

    const timer = setInterval(() =>{
      setSecondsList((prev) => prev -1)
    },1000)
    return () => clearInterval(timer)
  },[secondsLeft])
const isOtpcomplete = otp.every((digit) => digit !== "")

const router = useRouter()
  return(
    <div className=" w-full  min-h-screen overflow-x-hidden bg-white">
      <OnboardingHeader />
      <main className="flex flex-col items-center mt-4 ">
      <div className="w-full justify-center mt-4 md:max-w-xl ">
        <div className="w-full max-w-sm sm:max-w-md md:max-w-xl">
         <ProgressIndicator currentStep={4} />
        </div>
            <div className="flex flex-col items-center gap-4 px-6 mt-4">
          <h1 className="text-4xl font-bold text-black">Confirm it&apos;s really you</h1>
    <p className="text-gray-500 font-medium text-black">we have sent a 6-digit code to your phone number to verify your identity.</p>
        <section className="flex p-4 flex-col gap-4 items-center">
          <div className="flex gap-3 p-4 bg-indigo-100 rounded-sm w-full">
            <MessageSquareCode className="w-10 h-15 text-indigo-500"/>
            <p className="text-sm">code sent to <span className="text-sm font-bold">+234 801 234 5678 </span></p>
            <b className="text-indigo-500">change</b>
          </div>
          {/* OTP code input */}
          <div className="flex gap-2 text-black border-black">
            {otp.map((digit, index)=>(
              <input key={index} type="text" inputMode="numeric" maxLength={1}
              ref={(el) => {inputRefs.current[index] = el}}
              value={digit} onChange={(e)=>{
                const value = e.target.value.replace(/[^0-9]/g, "") //only all digits
                const newOtp = [...otp]
                newOtp[index] = value
                setOtp(newOtp)


                if(value && index < otp.length - 1){
                  inputRefs.current[index + 1]?.focus()
                }
              }}
              onKeyDown={(e) =>{
                console.log(e.key, otp[index])
                if (e.key === "Backspace" && !otp[index] && index > 0){
inputRefs.current[index - 1]?.focus()
                }
              }}
              className="w-12 h-12 text-center text-xl border-2 border-gray-200 rounded-sm focus:outline-none focus:border-indigo-400" />

            )
            )}
          </div>
          <p className="text-black"> Didn&apos;t receive the code?{""}{ secondsLeft > 0 ?(<span className="text-indigo-500 font-bold ">Resend in 00:{secondsLeft.toString().padStart(2, "0")}</span>
          ):(
            <button type="button" className="text-indigo-500 font-bold" onClick={() => setSecondsList(28)}>Resend </button>
            )}</p>

  <div className="bg-indigo-100 mt-8 flex items-start rounded-sm p-4 ">
      <div className="p-3">
<LockKeyhole className="w-8 h-8 text-indigo-500"/>
      </div>
      <p className="text-indigo-500 font-medium">This keeps your account safe from unauthorized access.</p>
    </div>
      <div className="flex items-center gap-4 mx-auto mt-10">

         <Link href="/onboarding/identity"
          className="bg-white border-gray-200 border-2 w-full md:px-20 px-10 py-3 flex items-center text-black mt-auto rounded-sm">
          <ArrowLeft className="w-8 h-4 mt-1 text-black" />
          <p>Back</p>
          </Link>
<button disabled={!isOtpcomplete} onClick={() => router.push("/onboarding/success")}
          className={` ${isOtpcomplete ? "bg-indigo-500" : "bg-gray-300 cursor-not-allowed"  } md:px-20 px-10 py-3 flex items-center text-white mt-auto rounded-sm`}>
          <p>Continue</p>
          <ArrowRight className="w-8 h-4 mt-1 text-white" />
          </button>
        </div>
        </section>
    </div>
      </div>
      </main>
    </div>
  )
}