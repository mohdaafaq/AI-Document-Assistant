"use client";

import {
Home,
FileText,
Upload,
User
} from "lucide-react";


export default function MobileNav(){

return (

<div className="
fixed
bottom-0
left-0
right-0
md:hidden
bg-zinc-900
border-t
border-zinc-800
p-4
flex
justify-around
">


<Home className="text-indigo-400"/>

<FileText className="text-zinc-400"/>

<Upload className="text-zinc-400"/>

<User className="text-zinc-400"/>


</div>

)

}