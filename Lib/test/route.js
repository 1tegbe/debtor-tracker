import {SignJWT,jwtVerify} from "jose";
 
const secret= new Textencoder().encode(process.env.JWT_SECRET)
export const generateToken=async(user)=>{
 return await new SignJWT({
    id:user.id,
    email:user.email
})
.setProtectedHeader({alg: "HS256"})
.setIssuedAt()
.setExpirationTime()
.sign(secret)
}
 export const VerifyToken=async(token)=>{
     const {payload}= await jwtVerify(token,secret)
    return payload;
 }