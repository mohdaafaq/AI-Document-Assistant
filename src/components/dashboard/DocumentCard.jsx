import {
FileText
} from "lucide-react";


export default function DocumentCard(){

return (

<div className="
rounded-2xl
bg-zinc-900
border
border-zinc-800
p-5
hover:border-indigo-500
transition
">


<div className="flex gap-4">


<div className="
bg-indigo-600/20
p-3
rounded-xl
">

<FileText className="text-indigo-400"/>

</div>


<div>

<h3 className="text-white font-semibold">
Operating System.pdf
</h3>


<p className="text-sm text-zinc-500">
Uploaded today
</p>


</div>


</div>


</div>

)

}