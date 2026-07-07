
// Here is - app/(admin)/dashboard/page.tsx for inspection

import { redirect } from "next/navigation";
import { verifyAdmin } from "@/lib/auth";
import { EventForm } from "@/components/admin/EventForm";
import { ArtistForm } from "@/components/admin/ArtistForm";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { ManageEvents } from "@/components/admin/ManageEvents";
import { ManageArtists } from "@/components/admin/ManageArtists";
import { ManageSubscribers } from "@/components/admin/ManageSubscribers";
import { connectDB } from "@/lib/mongodb";
import { Subscriber } from "@/models/Subscriber";

type Event = {
  _id: string;
  title: string;
  date: string;
  time: string;
  price: string;
  cta: string;
  description: string;
  artist?: string;
  image: string;
  ticketUrl: string;
};

type Artist = {
  _id: string;
  name: string;
  bio: string;
  image: string;
};

type Subscriber = {
  _id: string;
  email: string;
  createdAt: string;
};

async function getSubscribers(): Promise<Subscriber[]> {
  await connectDB();

  const subscribers = await Subscriber.find()
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(subscribers));
}

async function getEvents(): Promise<Event[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/events`, {
    cache: "no-store",
  });

  if (!res.ok) return [];
  return res.json();
}

async function getArtists(): Promise<Artist[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/artists`, {
    cache: "no-store",
  });

  if (!res.ok) return [];
  return res.json();
}

export default async function AdminDashboardPage() {
  const admin = await verifyAdmin();

  if (!admin) {
    redirect("/login");
  }

  const [events, artists, subscribers] = await Promise.all([
    getEvents(),
    getArtists(),
    getSubscribers(),
  ]);

  return (
    <main className="min-h-screen bg-black px-4 py-10 text-white">
      <section className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-amber-300">
              Absolutely HTX
            </p>
            <h1 className="mt-2 text-4xl font-black bg-gradient-to-r from-lime-300 via-purple-400 to-amber-300 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-white/50">
              Hi Catherine, welcome to the dashboard! Here is where you manage upcoming shows and featured artists displayed on your website.
            </p>
          </div>

          <LogoutButton />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-md">
            <div className="mb-6">
              <h2 className="text-2xl font-black text-amber-200">
                Add Upcoming Show
              </h2>
              <p className="mt-2 text-sm text-white/40">
                Add event details and paste the Ticket Tailor link for RSVP or ticket purchase.
              </p>
            </div>

            <EventForm />
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-md">
            <div className="mb-6">
              <h2 className="text-2xl font-black text-amber-200">
                Add Featured Artist
              </h2>
              <p className="mt-2 text-sm text-white/40">
                Add artist details that will appear in the featured artists section.
              </p>
            </div>

            <ArtistForm />
          </section>
        </div>

        <div className="mt-10">
          <ManageSubscribers subscribers={subscribers} />
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <ManageEvents events={events} />
          <ManageArtists artists={artists} />
        </div>
      </section>
    </main>
  );
}


