import { cookies } from "next/headers";
import { verifyToken } from "./auth";
import User from "@/models/User";
import { connectDB } from "./db";


export async function getUser(){

try{

const cookieStore = await cookies();

const token =
cookieStore.get("token")?.value;


if(!token){
return null;
}


const decoded =
verifyToken(token);


await connectDB();


const user =
await User.findById(decoded.id)
.select("-password");


return user;


}
catch(error){

return null;

}

}