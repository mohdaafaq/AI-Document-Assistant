"use client";

import Link from "next/link";
import {
  Home,
  FileText,
  Upload,
  Settings,
  LogOut
} from "lucide-react";


const menu = [
  {
    name:"Dashboard",
    icon:Home
  },
  {
    name:"Documents",
    icon:FileText
  },
  {
    name:"Upload",
    icon:Upload
  },
  {
    name:"Settings",
    icon:Settings
  }
];

import { useRouter } from "next/navigation";





export default function Sidebar(){
    
return (

<aside className="
hidden
md:flex
w-64
min-h-screen
bg-zinc-900
border-r
border-zinc-800
flex-col
p-6
">


<h1 className="
text-2xl
font-bold
text-white
mb-10
">

📄 DocAI

</h1>


<nav className="space-y-3">


{
menu.map((item)=>{

const Icon=item.icon;

return (

<Link
key={item.name}
href="#"
className="
flex
items-center
gap-3
rounded-xl
px-4
py-3
text-zinc-400
hover:bg-indigo-600/20
hover:text-white
transition
"
>

<Icon size={20}/>

{item.name}

</Link>

)

})

}


</nav>


<div className="mt-auto">


<button
className="
flex
items-center
gap-3
text-zinc-400
hover:text-white
"
>

<LogOut size={20}/>

Logout

</button>


</div>


</aside>

)

}