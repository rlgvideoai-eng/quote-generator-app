import { NextResponse } from "next/server";

const SCENERY_QUERIES = [
  "mountain landscape",
  "forest scenery",
  "ocean sunset",
  "valley nature",
  "mountain lake",
  "coastal scenery",
];

const FALLBACK_SCENERY = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&q=80",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80",
];

export async function GET() {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    const url =
      FALLBACK_SCENERY[Math.floor(Math.random() * FALLBACK_SCENERY.length)];
    return NextResponse.json({ url });
  }

  try {
    const query =
      SCENERY_QUERIES[Math.floor(Math.random() * SCENERY_QUERIES.length)];
    const res = await fetch(
      `https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&orientation=landscape`,
      { headers: { Authorization: `Client-ID ${accessKey}` } }
    );
    if (!res.ok) throw new Error("Unsplash API error");
    const data = await res.json();
    const url = `${data.urls?.regular || data.urls?.full}?w=1920&q=80`;
    return NextResponse.json({ url });
  } catch {
    const url =
      FALLBACK_SCENERY[Math.floor(Math.random() * FALLBACK_SCENERY.length)];
    return NextResponse.json({ url });
  }
}
