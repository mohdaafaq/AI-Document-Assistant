"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  Users,
  FileText,
  Sparkles,
  Clock
} from "lucide-react";


const stats = [
  {
    icon: Users,
    value: 10000,
    suffix: "+",
    title: "Active Users",
    desc: "Students and professionals"
  },
  {
    icon: FileText,
    value: 1000000,
    suffix: "+",
    title: "Documents",
    desc: "Processed with AI"
  },
  {
    icon: Sparkles,
    value: 99.9,
    suffix: "%",
    title: "Accuracy",
    desc: "AI generated insights"
  },
  {
    icon: Clock,
    value: 24,
    suffix: "/7",
    title: "Availability",
    desc: "Always ready"
  }
];


export default function Stats(){

return (

<section className="py-24 bg-zinc-900">

<div className="max-w-7xl mx-auto px-6">


<motion.div
initial={{opacity:0,y:20}}
whileInView={{opacity:1,y:0}}
viewport={{once:true}}
className="text-center mb-14"
>

<h2 className="text-4xl md:text-5xl font-bold text-white">
Trusted by Thousands
</h2>

<p className="mt-4 text-zinc-400">
Powering smarter learning with artificial intelligence.
</p>

</motion.div>



<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">


{
stats.map((item,index)=>{

const Icon=item.icon;


return (

<motion.div

key={item.title}

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
delay:index*0.15
}}

viewport={{
once:true
}}

whileHover={{
y:-8
}}

className="
rounded-3xl
border
border-zinc-800
bg-zinc-950
p-8
text-center
"

>


<div className="
mx-auto
mb-5
flex
h-14
w-14
items-center
justify-center
rounded-2xl
bg-indigo-600/20
">

<Icon 
className="text-indigo-400"
/>

</div>



<h3 className="text-4xl font-bold text-white">

<CountUp
end={item.value}
duration={2.5}
/>

{item.suffix}

</h3>


<h4 className="mt-3 text-xl font-semibold text-white">
{item.title}
</h4>


<p className="mt-2 text-zinc-500">
{item.desc}
</p>


</motion.div>

)

})

}


</div>

</div>

</section>

)

}