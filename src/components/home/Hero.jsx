"use client";

import { motion } from "framer-motion";
import { Sparkles, FileText, BrainCircuit, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
              <Sparkles size={16}/>
              AI Powered Learning
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
              Chat with your
              <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Documents
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-zinc-400">
              Upload PDFs, ask questions, generate summaries,
              create flashcards, and study smarter with AI.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold transition hover:bg-indigo-500">
                Get Started
                <ArrowRight size={18}/>
              </button>

              <button className="rounded-xl border border-zinc-700 px-6 py-3 hover:bg-zinc-900">
                Watch Demo
              </button>
            </div>

            <div className="mt-12 flex gap-10">
              <div>
                <h2 className="text-3xl font-bold">10K+</h2>
                <p className="text-zinc-500">Students</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">1M+</h2>
                <p className="text-zinc-500">Documents</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">99%</h2>
                <p className="text-zinc-500">Accuracy</p>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity:0, scale:.9 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ duration:.7 }}
            className="relative"
          >
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900/70 p-6 backdrop-blur">

              <div className="rounded-xl bg-zinc-800 p-4">

                <div className="flex items-center gap-3">
                  <FileText className="text-indigo-400"/>
                  <div>
                    <h3 className="font-semibold">
                      Operating_System.pdf
                    </h3>
                    <p className="text-sm text-zinc-400">
                      Uploaded Successfully
                    </p>
                  </div>
                </div>

              </div>

              <motion.div
                animate={{ y:[0,-12,0] }}
                transition={{
                  duration:3,
                  repeat:Infinity
                }}
                className="mt-8 rounded-xl bg-indigo-600 p-5"
              >
                <div className="flex items-center gap-3">
                  <BrainCircuit/>

                  <div>
                    <h3 className="font-bold">
                      AI Summary
                    </h3>

                    <p className="text-indigo-100 text-sm mt-1">
                      Memory management is a technique used
                      by the operating system...
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ x:[0,12,0] }}
                transition={{
                  repeat:Infinity,
                  duration:4
                }}
                className="mt-6 rounded-xl border border-zinc-700 p-4"
              >
                💬 Ask anything about this PDF...
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}