import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { createToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return Response.json(
        {
          message: "Invalid credentials",
        },
        {
          status: 400,
        },
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return Response.json(
        {
          message: "Invalid credentials",
        },
        {
          status: 400,
        },
      );
    }

const token = createToken(user._id);


const cookieStore = await cookies();


cookieStore.set(
  "token",
  token,
  {
    httpOnly:true,
    secure:process.env.NODE_ENV === "production",
    sameSite:"strict",
    maxAge:60 * 60 * 24 * 7,
    path:"/"
  }
);


return Response.json({
 message:"Login successful",
 user:{
   name:user.name,
   email:user.email
 }
});


}
catch(error){

return Response.json(
{
message:error.message
},
{
status:500
}
);

}

}