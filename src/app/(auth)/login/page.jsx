"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      router.push("/dashboard");
    } else {
      alert(data.message);
    }
  }

  return (
    <div
      className="
min-h-screen
flex
items-center
justify-center
bg-zinc-950
px-6
"
    >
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
        <h1
          className="
text-3xl
font-bold
text-white
text-center
"
        >
          Welcome Back
        </h1>

        <input
          className="input"
          placeholder="Email"
          type="email"
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          className="input"
          placeholder="Password"
          type="password"
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <button
          className="
mt-6
w-full
rounded-xl
bg-indigo-600
py-3
text-white
font-semibold
hover:bg-indigo-500
"
        >
          Login
        </button>
      </form>
    </div>
  );
}
