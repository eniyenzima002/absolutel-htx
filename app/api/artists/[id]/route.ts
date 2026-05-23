import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/auth";
import { Artist } from "@/models/Artist";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await verifyAdmin();

  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();

  await connectDB();

  if (!body.image) {
    return NextResponse.json({ error: "Image is required" }, { status: 400 });
  }

  const artist = await Artist.findByIdAndUpdate(id, body, { new: true });

  return NextResponse.json(artist);
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await verifyAdmin();

  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  await connectDB();

  await Artist.findByIdAndDelete(id);

  return NextResponse.json({ success: true });
}





