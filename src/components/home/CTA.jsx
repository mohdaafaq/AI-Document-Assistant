"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";


export default function CTA(){

return (

<section className="py-24 bg-zinc-900">

<div className="max-w-5xl mx-auto px-6">

<motion.div

initial={{opacity:0,scale:.95}}

whileInView={{opacity:1,scale:1}}

viewport={{once:true}}

className="
rounded-3xl
border
border-zinc-800
bg-gradient-to-br
from-indigo-600/20
to-purple-600/20
p-10
md:p-16
text-center
"

>


<h2 className="
text-4xl
md:text-6xl
font-bold
text-white
">

Start Learning Smarter
with AI

</h2>


<p className="
mt-6
text-zinc-300
max-w-2xl
mx-auto
">

Upload your documents and let AI
help you understand information faster.

</p>



<button
className="
mt-10
inline-flex
items-center
gap-2
rounded-xl
bg-indigo-600
px-8
py-4
font-semibold
hover:bg-indigo-500
transition
"
>

Get Started

<ArrowRight size={18}/>

</button>


</motion.div>


</div>

</section>

)

}