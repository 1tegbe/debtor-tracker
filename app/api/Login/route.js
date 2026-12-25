import {NextResponse} from "next/server";
import {cookie} from "next/headers"
import {generateToken} from "../../../Lib/test"
import bcrypt from "bcryptjs"
import {data_connect} from "../../../Lib/me"
 export const Login=async(req)=>{
    try{
 const {email,password}= await req.json()
if(!email || !password){
    return NextResponse.json({message:"enter the email and password"},
        {status:401}
    )
}
  const [users]=await data_connect.execute("SELECT email from customers where email=?",[email]) 
  if(ismatching.length===0){
  return  NextResponse.json({message:"invalid email or password"},{status:400})
  }
  const user=users[0]
  const compare_psd=await bcrypt.compare(password,user.password)
 if(!compare_psd){
    return  NextResponse.json({message:"invalid password"},{status:401})
 }

 //  to generate the jwt
  const token= generateToken(user);
   
   const response=NextResponse.json({message:"login successfull",
    user:{
        id:user.id,
        email:user.email,
        username:user.first_name
    }
   })
   response.cookie.set("token",token,{
    httpOnly:true,
    secure:process.env.NODE_ENV==="production",
    sameSite: "lax",
            path: "/",
            maxAge: 60 * 60
   })
}
   catch (error) {

        console.error(error);

        return NextResponse.json(
            { message: "Something went wrong" },
            { status: 500 }
        );
    }
 }