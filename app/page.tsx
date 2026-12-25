'use client'
import Index from "./Page/Index";
import Navbar from "./Component/Navbar";
import {useRouter} from "next/navigation";
import {useState,useEffect} from "react"
export default function Home() {
  const router =useRouter()
  const [Isloggin, setIslogin]=useState(true)
  useEffect(() => {
    if (Isloggin) {
    router.push('/Function');
  }
  }, [Isloggin,router])
  

  return (
    <main className="min-h-screen bg-slate-50">
     <span>could not sign In</span>
    </main>
  )};

