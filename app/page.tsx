"use client";

import { useState, useCallback } from "react";

type Code = {
  quote: string;
  author: string;
  source?: string;
};

export default function Home() {
  const [code, setCode] = useState<Code | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchCode = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/code");
      const data = await res.json();
      setCode(data);
    } catch {
      setCode({
        quote: "Something went wrong. Try again.",
        author: "",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <main className="w-full max-w-xl">
        <h1 className="text-xl font-medium text-center text-neutral-600 dark:text-neutral-400 mb-10">
          Motivational Code Generator
        </h1>

        <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 p-8 min-h-[140px] flex flex-col items-center justify-center">
          {loading ? (
            <span className="text-neutral-400 dark:text-neutral-500 text-sm">
              Loading...
            </span>
          ) : code ? (
            <div className="text-center">
              <p className="text-lg md:text-xl text-neutral-800 dark:text-neutral-200 leading-relaxed">
                &ldquo;{code.quote}&rdquo;
              </p>
              {code.author && (
                <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-450">
                  — {code.author}
                </p>
              )}
            </div>
          ) : (
            <span className="text-neutral-400 dark:text-neutral-500 text-sm">
              Click below to get started
            </span>
          )}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            onClick={fetchCode}
            disabled={loading}
            className="px-6 py-2.5 text-sm font-medium text-white bg-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 rounded-md hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-50 transition-colors"
          >
            New code
          </button>
        </div>
      </main>
    </div>
  );
}
