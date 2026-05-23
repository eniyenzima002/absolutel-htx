// app/api/events/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/auth";
import { Event } from "@/models/Event";

// export async function GET() {
//   await connectDB();
//   const events = await Event.find().sort({ createdAt: -1 });
//   const events = await Event.find().sort({ date: 1 });
  
//   const now = new Date();
//   const events = await Event.find({
//     date: { $gte: now },
//   }).sort({ date: 1 });
//   return NextResponse.json(events);
// }

export async function GET() {
  await connectDB();

  const now = new Date();

  const houstonParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const map = Object.fromEntries(houstonParts.map((p) => [p.type, p.value]));

  const houstonTodayAsUTC = new Date(
    Date.UTC(
      Number(map.year),
      Number(map.month) - 1,
      Number(map.day)
    )
  );

  const events = await Event.find({
    date: { $gte: houstonTodayAsUTC },
  }).sort({ date: 1 });

  return NextResponse.json(events);
}

export async function POST(req: Request) {
  const admin = await verifyAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectDB();
  const body = await req.json();
  const event = await Event.create(body);

  return NextResponse.json(event);
}