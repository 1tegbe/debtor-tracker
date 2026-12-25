'use client'
import React,{useState} from 'react'
import {useRouter} from "next/navigation"

 const Account = () => {
  const router=useRouter()
  const[selected,setSelected]=useState(false)
  const handleSignin=()=>{
    if(!selected){
      router.push("/Function");
    }
    else{
      return;
    }
  }
    const handleLogin=()=>{
    if(!selected){
      router.push("/Login");
    }
    else{
      return;
    }
  }
  
  return (
  <div className="relative isolate grid w-full grid-cols-2 rounded-xl border border-white/70 bg-slate-200/55 p-1 shadow-inner backdrop-blur-md before:pointer-events-none before:absolute before:inset-y-1 before:left-1 before:w-[calc(50%-0.25rem)] before:translate-x-full before:rounded-lg before:border before:border-white/80 before:bg-white/75 before:shadow-md before:backdrop-blur-xl before:transition-transform before:duration-300 before:ease-out before:content-[''] has-[:first-child:focus]:before:translate-x-0 has-[:nth-child(2):focus]:before:translate-x-full">
    <button onClick={handleSignin} className="relative z-10 rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950">Sign in</button>
    <button className="relative z-10 rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950" onClick={handleLogin}>Login</button>
    </div>
  )
}
export default Account;
