import { Redis } from "@upstash/redis";
import { NextRequest, NextResponse } from "next/server";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const LEADERBOARD_KEY = "whoamai:leaderboard";
const MAX_ENTRIES = 50;

export interface LeaderboardEntry {
  name: string;
  score: number;
  identity?: string;
  date: string;
}

// GET — fetch the leaderboard
export async function GET() {
  try {
    const raw = await redis.lrange(LEADERBOARD_KEY, 0, MAX_ENTRIES - 1);

    const entries: LeaderboardEntry[] = raw.map((item) => {
      const parsed = typeof item === "string" ? JSON.parse(item) : (item as LeaderboardEntry);
      // Omit identity from the response to prevent spoiling the game
      return {
        name: parsed.name,
        score: parsed.score,
        date: parsed.date,
      };
    });

    return NextResponse.json({ entries });
  } catch (err) {
    console.error("Leaderboard GET error:", err);
    return NextResponse.json({ entries: [] });
  }
}

// POST — submit a score
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, score, identity, date } = body;

    if (!name || typeof score !== "number" || !identity || !date) {
      return NextResponse.json(
        { error: "Missing required fields: name, score, identity, date" },
        { status: 400 }
      );
    }

    // Sanitize
    const entry: LeaderboardEntry = {
      name: String(name).slice(0, 20).trim(),
      score: Math.max(1, Math.floor(score)),
      identity: String(identity).slice(0, 30),
      date: String(date).slice(0, 10),
    };

    // Get current leaderboard to insert in sorted position
    const raw = await redis.lrange(LEADERBOARD_KEY, 0, -1);
    const existing: LeaderboardEntry[] = raw.map((item) => {
      if (typeof item === "string") return JSON.parse(item);
      return item as LeaderboardEntry;
    });

    // Add new entry and sort by score (ascending — lower is better)
    existing.push(entry);
    existing.sort((a, b) => a.score - b.score);

    // Keep only top N
    const trimmed = existing.slice(0, MAX_ENTRIES);

    // Rewrite the list atomically
    const pipeline = redis.pipeline();
    pipeline.del(LEADERBOARD_KEY);
    for (const e of trimmed) {
      pipeline.rpush(LEADERBOARD_KEY, JSON.stringify(e));
    }
    await pipeline.exec();

    return NextResponse.json({ success: true, rank: trimmed.indexOf(entry) + 1 });
  } catch (err) {
    console.error("Leaderboard POST error:", err);
    return NextResponse.json(
      { error: "Failed to save score." },
      { status: 500 }
    );
  }
}
