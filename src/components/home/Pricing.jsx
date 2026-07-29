"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";


const plans = [
  {
    name: "Free",
    price: "₹0",
    description: "For students getting started",
    features: [
      "5 Documents/month",
      "Basic AI Chat",
      "Basic Summaries",
      "Community Support"
    ],
  },

  {
    name: "Pro",
    price: "₹499",
    description: "For serious learners",
    popular: true,
    features: [
      "Unlimited Documents",
      "Advanced AI Chat",
      "AI Flashcards",
      "PDF Export",
      "Priority Support"
    ],
  },

  {
    name: "Team",
    price: "₹1499",
    description: "For teams and organizations",
    features: [
      "Multiple Users",
      "Shared Workspace",
      "Unlimited Storage",
      "Dedicated Support"
    ],
  }
];


export default function Pricing(){

return (

<section
id="pricing"
className="py-24 bg-zinc-900"
>

<div className="max-w-7xl mx-auto px-6">


<div className="text-center mb-16">

<span className="text-indigo-400 font-semibold">
PRICING
</span>

<h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
Simple Pricing
</h2>

<p className="mt-4 text-zinc-400">
Choose a plan that fits your learning needs.
</p>

</div>



<div className="grid gap-8 lg:grid-cols-3">


{
plans.map((plan,index)=>(


<motion.div

key={plan.name}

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
y:-10
}}

className={`
relative rounded-3xl p-8 border

${
plan.popular
?
"border-indigo-500 bg-indigo-500/10"
:
"border-zinc-800 bg-zinc-950"
}

`}

>


{
plan.popular && (

<div className="
absolute
top-5
right-5
rounded-full
bg-indigo-600
px-4
py-1
text-sm
">

Popular

</div>

)

}



<h3 className="text-2xl font-bold text-white">
{plan.name}
</h3>


<p className="mt-2 text-zinc-400">
{plan.description}
</p>



<div className="mt-6">

<span className="text-5xl font-bold text-white">
{plan.price}
</span>

<span className="text-zinc-400">
/month
</span>

</div>



<ul className="mt-8 space-y-4">


{
plan.features.map(feature=>(

<li
key={feature}
className="flex items-center gap-3 text-zinc-300"
>

<div className="
rounded-full
bg-indigo-600/20
p-1
">

<Check
size={16}
className="text-indigo-400"
/>

</div>

{feature}

</li>

))

}


</ul>



<button
className={`
mt-10 w-full rounded-xl py-3 font-semibold transition

${
plan.popular
?
"bg-indigo-600 hover:bg-indigo-500"
:
"bg-zinc-800 hover:bg-zinc-700"
}

`}
>

Get Started

</button>


</motion.div>


))

}


</div>

</div>

</section>

)

}