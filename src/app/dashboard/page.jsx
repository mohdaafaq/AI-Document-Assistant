import Sidebar from "@/components/dashboard/Sidebar";
import MobileNav from "@/components/dashboard/MobileNav";
import StatsCard from "@/components/dashboard/StatsCard";
import DocumentCard from "@/components/dashboard/DocumentCard";

import {
FileText,
Brain,
Upload
} from "lucide-react";
import { getUser } from "@/lib/getUser";


export default async function Dashboard(){

const user = await getUser();


if(!user){
redirect("/login");
}

return (

<div className="
flex
bg-zinc-950
min-h-screen
">


<Sidebar/>


<main className="
flex-1
p-6
pb-24
md:p-10
">


<h1 className="text-4xl font-bold text-white capitalize">

Good Morning, {user.name}

</h1>


<p className="text-zinc-400 mt-2">

{user.email}

</p>


<p className="text-zinc-400 mt-2">
Manage your AI documents.
</p>



<div className="
grid
gap-6
mt-10
sm:grid-cols-2
lg:grid-cols-3
">


<StatsCard
title="Documents"
value="24"
icon={FileText}
/>


<StatsCard
title="AI Queries"
value="156"
icon={Brain}
/>


<StatsCard
title="Storage"
value="2.5 GB"
icon={Upload}
/>


</div>



<h2 className="
text-2xl
font-bold
text-white
mt-12
mb-6
">

Recent Documents

</h2>


<div className="
grid
gap-5
md:grid-cols-2
lg:grid-cols-3
">


<DocumentCard/>

<DocumentCard/>

<DocumentCard/>


</div>


</main>


<MobileNav/>


</div>

)

}