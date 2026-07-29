"use client";

import { motion } from "framer-motion";
import { Bot, User, FileText, Sparkles } from "lucide-react";

const messages = [
  {
    type: "user",
    text: "Explain virtual memory in simple words.",
  },
  {
    type: "ai",
    text: "Virtual memory allows your computer to use part of the storage as extra RAM, helping it run more programs efficiently.",
  },
  {
    type: "user",
    text: "Summarize Chapter 3.",
  },
  {
    type: "ai",
    text: "Chapter 3 covers memory management, paging, segmentation, and virtual memory with practical examples.",
  },
];

export default function AIDemo() {
  return (
    <section className="py-28 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-indigo-400 font-semibold">
            LIVE AI PREVIEW
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Chat With Your Documents
          </h2>

          <p className="mt-5 text-zinc-400 max-w-2xl mx-auto">
            Ask questions naturally and receive AI-powered answers in seconds.
          </p>
        </div>

        <motion.div
          initial={{ opacity:0, scale:.95 }}
          whileInView={{ opacity:1, scale:1 }}
          viewport={{ once:true }}
          className="mx-auto max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-900 overflow-hidden shadow-2xl"
        >

          <div className="border-b border-zinc-800 p-5 flex items-center gap-3">
            <FileText className="text-indigo-400"/>
            <div>
              <h3 className="font-semibold text-white">
                Operating_System.pdf
              </h3>
              <p className="text-sm text-zinc-500">
                Ready for AI chat
              </p>
            </div>
          </div>

          <div className="space-y-6 p-6">

            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity:0, x: msg.type==="user"?40:-40 }}
                whileInView={{ opacity:1, x:0 }}
                transition={{ delay:index*.2 }}
                viewport={{ once:true }}
                className={`flex gap-3 ${
                  msg.type==="user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {msg.type==="ai" && (
                  <div className="h-10 w-10 rounded-full bg-indigo-600 flex items-center justify-center">
                    <Bot size={18}/>
                  </div>
                )}

                <div
                  className={`max-w-sm rounded-2xl px-5 py-4 ${
                    msg.type==="user"
                      ? "bg-indigo-600"
                      : "bg-zinc-800"
                  }`}
                >
                  {msg.text}
                </div>

                {msg.type==="user" && (
                  <div className="h-10 w-10 rounded-full bg-zinc-700 flex items-center justify-center">
                    <User size={18}/>
                  </div>
                )}
              </motion.div>
            ))}

          </div>

          <div className="border-t border-zinc-800 p-5">
            <div className="rounded-xl bg-zinc-800 flex items-center px-4 py-3">
              <Sparkles
                size={18}
                className="text-indigo-400 mr-3"
              />

              <input
                disabled
                placeholder="Ask anything about your document..."
                className="w-full bg-transparent outline-none text-zinc-400"
              />
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}