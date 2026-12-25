
 import bcrypt  from "bcryptjs"
import {data_connect} from "../../../Lib/me"
import {NextResponse} from "next/server"
export const POST=async(req)=>{
  try {
    const{name,email,password}= await req.json()
 if(!name||!email||!password){
return NextResponse.json({
    message:"please enter your complete details"
  },
  {status:400})}

  // to check if the email already exist;
 const connect= await data_connect; 
  const [existinguser]=await connect.query("SELECT email FROM customers WHERE email=? ",[email])
   if(existinguser.length>0){
NextResponse.json({message:" email already exist"},
  {status: 401}
)
   }
    const hashedpassword= await bcrypt.hash(password,12)

    // to save the data in the database

    const Data= await data_connect
    const insertData=await Data.query("insert into customers(first_name,email,password) values(?,?,?)",[name,email,hashedpassword])
    return NextResponse.json({
      message:"registration successfull"
    },{status:200});
  }
 
 catch (error) {
    console.log(desc.error)
    NextResponse.json({message:"couldnt process data "}, {
      status:501
    })
  }
   }
