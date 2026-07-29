"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";


const questions = [
  {
    q: "What types of documents can I upload?",
    a: "You can upload PDF, DOCX, PPT, and TXT files and chat with them using AI."
  },
  {
    q: "How does AI understand my documents?",
    a: "The system processes your document content and creates an AI knowledge layer to answer your questions."
  },
  {
    q: "Is my data secure?",
    a: "Yes, documents are stored securely and users have full control over their files."
  },
  {
    q: "Can I generate summaries and notes?",
    a: "Yes, you can create summaries, flashcards, and study notes instantly."
  },
];


export default function FAQ(){

const [open,setOpen]=useState(null);


return (

<section
id="faq"
className="py-24 bg-zinc-950"
>

<div className="max-w-4xl mx-auto px-6">


<div className="text-center mb-14">

<span className="text-indigo-400 font-semibold">
FAQ
</span>

<h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
Frequently Asked Questions
</h2>

</div>



<div className="space-y-5">

{
questions.map((item,index)=>(

<div
key={item.q}
className="
rounded-2xl
border
border-zinc-800
bg-zinc-900
overflow-hidden
"
>

<button

onClick={()=>setOpen(open===index ? null:index)}

className="
w-full
flex
items-center
justify-between
p-6
text-left
text-white
font-semibold
"

>

{item.q}

<ChevronDown
className={`transition ${
open===index ? "rotate-180":""
}`}
/>

</button>



<motion.div

initial={false}

animate={{
height: open===index ? "auto":0,
opacity: open===index ? 1:0
}}

className="overflow-hidden"

>

<p className="px-6 pb-6 text-zinc-400">
{item.a}
</p>

</motion.div>


</div>

))

}

</div>


</div>

</section>

)

}