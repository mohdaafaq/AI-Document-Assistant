export default function StatsCard({
title,
value,
icon:Icon
}){


return (

<div className="
rounded-2xl
bg-zinc-900
border
border-zinc-800
p-6
">

<div className="flex justify-between">

<div>

<p className="text-zinc-400">
{title}
</p>

<h2 className="
text-3xl
font-bold
text-white
mt-2
">

{value}

</h2>

</div>


<div className="
bg-indigo-600/20
p-3
rounded-xl
">

<Icon className="text-indigo-400"/>

</div>


</div>

</div>

)

}