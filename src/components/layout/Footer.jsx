import Link from "next/link";
import {
FaGithub,
FaTwitter,
FaLinkedin
} from "react-icons/fa";


export default function Footer(){

return (

<footer className="border-t border-zinc-800 bg-zinc-950">

<div className="
max-w-7xl
mx-auto
px-6
py-12
">


<div className="
grid
gap-10
md:grid-cols-4
">


<div>

<h2 className="
text-2xl
font-bold
text-white
">
DocAI
</h2>

<p className="mt-4 text-zinc-500">
AI powered document assistant.
</p>

</div>



<div>

<h3 className="text-white font-semibold">
Product
</h3>

<ul className="mt-4 space-y-3 text-zinc-500">

<li>Features</li>
<li>Pricing</li>
<li>AI Chat</li>

</ul>

</div>



<div>

<h3 className="text-white font-semibold">
Company
</h3>

<ul className="mt-4 space-y-3 text-zinc-500">

<li>About</li>
<li>Contact</li>
<li>Privacy</li>

</ul>

</div>



<div>

<h3 className="text-white font-semibold">
Follow
</h3>

<div className="flex gap-4 mt-4">

<FaGithub/>
<FaTwitter/>
<FaLinkedin/>

</div>

</div>


</div>


<div className="
mt-10
border-t
border-zinc-800
pt-6
text-center
text-zinc-500
">

© 2026 DocAI. All rights reserved.

</div>


</div>

</footer>

)

}