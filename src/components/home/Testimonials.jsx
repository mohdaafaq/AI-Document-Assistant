"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ayesha Khan",
    role: "Computer Science Student",
    review:
      "DocAI helps me understand long PDFs quickly. I can summarize chapters and create notes instantly.",
  },
  {
    name: "Rahul Sharma",
    role: "Software Developer",
    review:
      "I use it for technical documentation and research papers. It saves a lot of time.",
  },
  {
    name: "Sara Patel",
    role: "Research Student",
    review:
      "The AI chat feature makes reading complex documents much easier.",
  },
];


export default function Testimonials() {

return (

<section className="py-24 bg-zinc-950">

<div className="max-w-7xl mx-auto px-6">


<motion.div

initial={{opacity:0,y:20}}

whileInView={{opacity:1,y:0}}

viewport={{once:true}}

className="text-center mb-16"

>

<span className="text-indigo-400 font-semibold">
TESTIMONIALS
</span>


<h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
Loved by Students & Professionals
</h2>


<p className="mt-5 text-zinc-400 max-w-2xl mx-auto">
See how people use AI to learn and work faster.
</p>


</motion.div>



<div className="grid gap-8 md:grid-cols-3">


{
testimonials.map((item,index)=>(


<motion.div

key={item.name}

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
delay:index*0.15
}}

whileHover={{
y:-8
}}

className="
rounded-3xl
border
border-zinc-800
bg-zinc-900
p-8
"


>


{/* Stars */}

<div className="flex gap-1 mb-6">

{
[1,2,3,4,5].map((star)=>(
<Star
key={star}
size={18}
className="fill-yellow-400 text-yellow-400"
/>
))
}

</div>



<p className="text-zinc-300 leading-7">
"{item.review}"
</p>



<div className="mt-8 flex items-center gap-4">


<div className="
h-12
w-12
rounded-full
bg-indigo-600
flex
items-center
justify-center
font-bold
">

{item.name.charAt(0)}

</div>


<div>

<h4 className="font-semibold text-white">
{item.name}
</h4>

<p className="text-sm text-zinc-500">
{item.role}
</p>

</div>


</div>



</motion.div>


))

}


</div>

</div>

</section>

)

}