import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/auth";
import { Subscriber } from "@/models/Subscriber";

export async function GET() {
  const admin = await verifyAdmin();

  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const subscribers = await Subscriber.find().sort({ createdAt: -1 });

  return NextResponse.json(subscribers);
}

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    await connectDB();

    const existing = await Subscriber.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existing) {
      return NextResponse.json({ success: true, alreadyExists: true });
    }

    const subscriber = await Subscriber.create({
      email: email.toLowerCase().trim(),
    });

    return NextResponse.json(subscriber);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to subscribe" },
      { status: 500 }
    );
  }
}



