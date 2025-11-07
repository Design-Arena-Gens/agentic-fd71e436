/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useMemo, useState } from "react";
import classNames from "classnames";
import {
  randomEmoji,
  randomHexColor,
  randomInt,
  randomPrompt
} from "../lib/random";

type GeneratorKey = "color" | "number" | "prompt" | "emoji";

const generatorConfig: Record<
  GeneratorKey,
  {
    label: string;
    description: string;
    generate: () => string;
  }
> = {
  color: {
    label: "Color Spark",
    description: "Pick a fresh palette anchor to kickstart your design mood.",
    generate: () => randomHexColor()
  },
  number: {
    label: "Lucky Number",
    description: "A spontaneous integer between 0 and 999 to challenge your odds.",
    generate: () => randomInt(0, 999).toString()
  },
  prompt: {
    label: "Idea Prompt",
    description: "Creative seeds to fuel stories, brainstorms, or concept art.",
    generate: () => randomPrompt()
  },
  emoji: {
    label: "Vibe Check",
    description: "An emoji to set the tone of your next message or brainstorm.",
    generate: () => randomEmoji()
  }
};

export default function Home() {
  const [values, setValues] = useState<Record<GeneratorKey, string>>(() => ({
    color: randomHexColor(),
    number: randomInt(0, 999).toString(),
    prompt: randomPrompt(),
    emoji: randomEmoji()
  }));

  const [history, setHistory] = useState<Record<GeneratorKey, string[]>>({
    color: [],
    number: [],
    prompt: [],
    emoji: []
  });

  useEffect(() => {
    const interval = window.setInterval(() => reroll("emoji"), 15000);
    return () => window.clearInterval(interval);
  }, []);

  const reroll = (key: GeneratorKey) => {
    setValues((prev) => {
      const nextValue = generatorConfig[key].generate();
      setHistory((prevHistory) => ({
        ...prevHistory,
        [key]: [nextValue, ...prevHistory[key]].slice(0, 5)
      }));
      return {
        ...prev,
        [key]: nextValue
      };
    });
  };

  const rerollAll = () => {
    (Object.keys(generatorConfig) as GeneratorKey[]).forEach(reroll);
  };

  const gradients = useMemo(
    () => [
      "from-sky-500 via-indigo-500 to-charcoal",
      "from-emerald-500 via-lime-500 to-charcoal",
      "from-orange-500 via-pink-500 to-charcoal",
      "from-cyan-500 via-blue-500 to-charcoal"
    ],
    []
  );

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-10">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_60%)]" />
      <header className="flex flex-col items-center gap-4 text-center">
        <span className="rounded-full border border-cyan-500/50 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-cyan-200">
          Randomarium
        </span>
        <h1 className="text-balance text-4xl font-semibold leading-tight md:text-6xl">
          Spark ideas with playful randomness.
        </h1>
        <p className="max-w-xl text-pretty text-sm text-slate-300 md:text-base">
          Shuffle colors, prompts, numbers, and vibes to nudge your creativity
          forward. Refresh a single card or roll the entire deck in one click.
        </p>
        <button
          onClick={rerollAll}
          className="mt-2 rounded-full bg-accent px-6 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:scale-105"
        >
          Reroll Everything
        </button>
      </header>

      <section className="mt-10 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
        {(Object.keys(generatorConfig) as GeneratorKey[]).map((key, index) => {
          const { label, description } = generatorConfig[key];
          const value = values[key];
          const gradient = gradients[index % gradients.length];
          const isColor = key === "color";

          return (
            <article
              key={key}
              className={classNames(
                "group relative overflow-hidden rounded-3xl border border-white/5 bg-slate-900/40 p-6 backdrop-blur transition duration-300",
                "hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-500/20"
              )}
            >
              <div
                className={`absolute inset-0 -z-10 opacity-60 blur-3xl transition duration-500 group-hover:opacity-90 group-hover:blur-2xl bg-gradient-to-br ${gradient}`}
              />
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-100">
                  {label}
                </h2>
                <button
                  onClick={() => reroll(key)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/15"
                >
                  Shuffle
                </button>
              </div>
              <p className="mt-2 text-sm text-slate-300">{description}</p>

              <div className="mt-6 flex h-36 items-center justify-center rounded-2xl bg-slate-950/60 text-center">
                {isColor ? (
                  <div className="flex flex-col items-center gap-3">
                    <div
                      className="h-16 w-16 rounded-full border border-white/20 shadow-inner shadow-black/40"
                      style={{ backgroundColor: value }}
                    />
                    <span className="font-mono text-lg tracking-wide">
                      {value}
                    </span>
                  </div>
                ) : (
                  <span
                    className={classNames(
                      "text-balance font-semibold",
                      key === "prompt"
                        ? "text-lg leading-relaxed text-slate-100"
                        : "text-3xl"
                    )}
                  >
                    {value}
                  </span>
                )}
              </div>

              <div className="mt-6 text-xs text-slate-400">
                <h3 className="font-semibold uppercase tracking-widest text-slate-300">
                  Recent pulls
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {history[key].length === 0 ? (
                    <span className="rounded-full bg-white/5 px-3 py-1">
                      Roll to populate
                    </span>
                  ) : (
                    history[key].map((item, itemIndex) => (
                      <span
                        key={`${key}-${item}-${itemIndex}`}
                        className="rounded-full bg-white/10 px-3 py-1 font-medium text-slate-200"
                      >
                        {item}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <footer className="mt-12 text-center text-xs text-slate-500">
        Crafted by Randomarium — refresh to reshuffle the universe.
      </footer>
    </main>
  );
}
