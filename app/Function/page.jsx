'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Account from "../Component/Account"
export default function FunctionPage() {
const navigate=useRouter()
const[first_name,setfirst_name]=useState('')
const [email,setEmail]=useState('')
const[phone,setphone]=useState(0)
const[password,setpassword]=useState("")

const send_data = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("/api/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: first_name,
        phone: phone,
        email: email
        
      }),
    });
    const result = await res.json();
    console.log(result);
    return navigate.push("/Login");
  } 
  catch (error) {
    console.log(error.message);
    alert("error:" + error.message)
  }
};


    return (
        <form onSubmit={send_data} method="post">
        <main className="mx-auto flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black px-6 py-12 text-white">
            <div className="w-full max-w-md">
                <Account />
                <h1 className="mb-6 mt-6 text-2xl font-semibold">Create your account</h1>
                
                <label className="flex flex-col gap-1 text-sm font-medium">
                    Name
                    <input 
                   className="rounded border border-slate-300 px-3 py-2 font-normal"
                        type="text"
                        name="text"
                        onChange={(e)=>{setfirst_name(e.target.value)}}
                        required
                    />
                </label>
                <label className="flex flex-col gap-1 text-sm font-medium">
                    Email
                    <input
                        className="rounded border border-slate-300 px-3 py-2 font-normal"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        onChange={(e)=>{setEmail(e.target.value)}}
                    />
                </label>
                 <label className="flex flex-col gap-1 text-sm font-medium">
                    Phone No
                    <input
                        className="rounded border border-slate-300 px-3 py-2 font-normal"
                        type="number"
                        name="phone"
                        autoComplete="email"
                        required
                        onChange={(e)=>{Number(setphone(e.target.value))}}
                    />
                </label>
                   
                <label className="flex flex-col gap-1 text-sm font-medium">
                    Password
                    <input
                        className="rounded border border-slate-300 px-3 py-2 font-normal"
                        type="password"
                      
                        autoComplete="new-password"
                        minLength={6}
               onChange={(e)=>{setpassword(e.target.value)}}
                        required
                    />
                </label>
                  <label className="flex flex-col gap-1 text-sm font-medium">
                    Confirm Password 
                    <input
                        className="rounded border border-slate-300 px-3 py-2 font-normal"
                        type="password"
                        name="password_"
                        autoComplete="new-password"
                        minLength={6}
                        required
                    />
                </label>
                 
                <button
                    className="rounded bg-slate-900 px-4 py-2 my-3 text-white disabled:opacity-60"
                    type="submit"
                   
                >

                <div> Creating account...</div> 
                </button>
               
            </div>
        
        </main>
        </form>
    );
}