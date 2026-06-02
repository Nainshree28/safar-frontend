import { NextRequest, NextResponse } from "next/server";

// Set BACKEND_URL in .env.local → BACKEND_URL=http://localhost:3001
const BACKEND = process.env.BACKEND_URL ?? "http://localhost:4001";

export async function POST(req: NextRequest) {
  const { message, sessionId } = await req.json();

  if (!message || !sessionId) {
    return NextResponse.json({ error: "message aur sessionId dono chahiye" }, { status: 400 });
  }

  try {
    const upstream = await fetch(`${BACKEND}/chat/trip`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // NestJS ChatService expects { prompt, sessionId }
      body: JSON.stringify({ prompt: message, sessionId }),
    });

    const data = await upstream.json();
    return NextResponse.json(data, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { error: "Backend se connect nahi ho paaya. Kya NestJS chal raha hai?" },
      { status: 502 }
    );
  }
}