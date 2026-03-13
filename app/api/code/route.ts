import { NextResponse } from "next/server";

// Fallback motivational codes when API fails (AI-style curated list)
const FALLBACK_CODES = [
  { q: "The only way to do great work is to love what you do.", a: "Steve Jobs" },
  { q: "Believe you can and you're halfway there.", a: "Theodore Roosevelt" },
  { q: "It does not matter how slowly you go as long as you do not stop.", a: "Confucius" },
  { q: "Everything you've ever wanted is on the other side of fear.", a: "George Addair" },
  { q: "Success is not final, failure is not fatal: it is the courage to continue that counts.", a: "Winston Churchill" },
  { q: "The future belongs to those who believe in the beauty of their dreams.", a: "Eleanor Roosevelt" },
  { q: "It is during our darkest moments that we must focus to see the light.", a: "Aristotle" },
  { q: "The only impossible journey is the one you never begin.", a: "Tony Robbins" },
  { q: "In the middle of difficulty lies opportunity.", a: "Albert Einstein" },
  { q: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", a: "Ralph Waldo Emerson" },
];

export async function GET() {
  try {
    const res = await fetch("https://zenquotes.io/api/random", {
      next: { revalidate: 0 },
    });
    const data = await res.json();

    if (Array.isArray(data) && data[0]?.q) {
      return NextResponse.json({
        quote: data[0].q,
        author: data[0].a,
        source: "api",
      });
    }
  } catch {
    // API failed, use fallback
  }

  // Use fallback: pick random from curated list
  const random = FALLBACK_CODES[Math.floor(Math.random() * FALLBACK_CODES.length)];
  return NextResponse.json({
    quote: random.q,
    author: random.a,
    source: "fallback",
  });
}
