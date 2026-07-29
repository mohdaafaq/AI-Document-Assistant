"use client";

import { motion } from "framer-motion";
import {
  UploadCloud,
  BrainCircuit,
  MessageSquareText,
  Download,
} from "lucide-react";

const steps = [
  {
    icon: UploadCloud,
    title: "Upload Document",
    description:
      "Upload PDFs, DOCX, PPT, or TXT files securely.",
  },
  {
    icon: BrainCircuit,
    title: "AI Understands",
    description:
      "Our AI analyzes your document within seconds.",
  },
  {
    icon: MessageSquareText,
    title: "Ask Questions",
    description:
      "Chat naturally and receive instant answers.",
  },
  {
    icon: Download,
    title: "Export Results",
    description:
      "Download summaries, notes, and flashcards.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="relative py-24 bg-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity:0, y:20 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 font-semibold uppercase tracking-widest">
            Workflow
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            How It Works
          </h2>

          <p className="mt-5 text-zinc-400 max-w-2xl mx-auto">
            From uploading your file to getting AI-powered insights,
            everything happens in just four simple steps.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity:0, y:30 }}
                whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }}
                transition={{ delay:index * .15 }}
                whileHover={{ y:-8 }}
                className="relative rounded-3xl border border-zinc-800 bg-zinc-950 p-8"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600">
                  <Icon size={30} />
                </div>

                <span className="absolute top-6 right-6 text-5xl font-black text-zinc-800">
                  0{index + 1}
                </span>

                <h3 className="mt-8 text-2xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 text-zinc-400">
                  {step.description}
                </p>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}