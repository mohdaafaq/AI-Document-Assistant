"use client";

import { motion } from "framer-motion";
import {
  FileUp,
  MessageCircle,
  Sparkles,
  Languages,
  Brain,
  Download,
} from "lucide-react";

const features = [
  {
    icon: FileUp,
    title: "Upload Documents",
    desc: "Upload PDFs, DOCX, PPT, and TXT files in seconds.",
  },
  {
    icon: MessageCircle,
    title: "Chat with AI",
    desc: "Ask questions naturally and receive instant answers.",
  },
  {
    icon: Sparkles,
    title: "Smart Summaries",
    desc: "Generate concise summaries with one click.",
  },
  {
    icon: Languages,
    title: "Translate",
    desc: "Translate documents into multiple languages.",
  },
  {
    icon: Brain,
    title: "Flashcards",
    desc: "Turn your notes into study flashcards instantly.",
  },
  {
    icon: Download,
    title: "Export",
    desc: "Download summaries as PDF or Markdown.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 bg-zinc-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 font-semibold uppercase tracking-wider">
            Features
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold">
            Everything You Need
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-zinc-400">
            Powerful AI tools designed to help students,
            professionals, and researchers learn faster.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8 backdrop-blur transition-all hover:border-indigo-500"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-indigo-600/15 p-4 transition group-hover:bg-indigo-600">
                  <Icon
                    size={30}
                    className="text-indigo-400 group-hover:text-white"
                  />
                </div>

                <h3 className="text-2xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-zinc-400 leading-7">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}