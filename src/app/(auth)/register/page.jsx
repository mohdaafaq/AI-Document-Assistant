"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function Register(){

const router = useRouter();

const [form,setForm] = useState({
  name:"",
  email:"",
  password:""
});


async function handleSubmit(e){

e.preventDefault();

console.log("Form Data:",form);


try{

const res = await fetch("/api/auth/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(form)

});


const data = await res.json();

console.log("Response:",data);


if(res.ok){

alert("Registration successful");

router.push("/login");

}
else{

alert(data.message);

}


}
catch(error){

console.log(error);

}

}



return (

<div className="
min-h-screen
bg-zinc-950
flex
items-center
justify-center
px-6
">


<form
onSubmit={handleSubmit}
className="
w-full
max-w-md
bg-zinc-900
border
border-zinc-800
rounded-3xl
p-8
"
>


<h1 className="
text-3xl
font-bold
text-white
text-center
">

Create Account

</h1>


<input
className="input"
placeholder="Name"
value={form.name}
onChange={(e)=>
setForm({
...form,
name:e.target.value
})
}
/>


<input
className="input"
placeholder="Email"
type="email"
value={form.email}
onChange={(e)=>
setForm({
...form,
email:e.target.value
})
}
/>


<input
className="input"
placeholder="Password"
type="password"
value={form.password}
onChange={(e)=>
setForm({
...form,
password:e.target.value
})
}
/>



<button
type="submit"
className="
mt-6
w-full
bg-indigo-600
py-3
rounded-xl
text-white
"
>

Register

</button>


</form>


</div>

)

}