"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUpload } from "./ImageUpload";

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

export function ManageEvents({ events }: { events: Event[] }) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    const confirmed = confirm("Are you sure you want to delete this event?");
    if (!confirmed) return;

    setLoadingId(id);

    await fetch(`/api/events/${id}`, {
      method: "DELETE",
    });

    setLoadingId(null);
    router.refresh();
  }

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>, id: string) {
    e.preventDefault();
    setLoadingId(id);

    const formData = new FormData(e.currentTarget);

    const payload = {
      title: formData.get("title"),
      date: formData.get("date"),
      time: formData.get("time"),
      price: formData.get("price"),
      cta: formData.get("cta"),
      description: formData.get("description"),
      artist: formData.get("artist"),
      image: formData.get("newImage") || formData.get("currentImage"),
      ticketUrl: formData.get("ticketUrl"),
    };

    await fetch(`/api/events/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    setEditingId(null);
    setLoadingId(null);
    router.refresh();
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-md">
      <h2 className="text-2xl font-black text-amber-200">
        Manage Upcoming Shows
      </h2>

      <div className="mt-6 grid gap-5">
        {events.length === 0 ? (
          <p className="text-white/40">No events yet.</p>
        ) : (
          events.map((event) => (
            <div
              key={event._id}
              className="rounded-2xl border border-white/10 bg-black/40 p-4"
            >
              {editingId === event._id ? (
                <form
                  onSubmit={(e) => handleUpdate(e, event._id)}
                  className="grid gap-4"
                >
                  <input name="title" defaultValue={event.title} className="admin-input" required />
                  <input
                    type="date"
                    name="date"
                    defaultValue={new Date(event.date).toISOString().split("T")[0]}
                    className="admin-input"
                    required
                  />
                  <input name="time" defaultValue={event.time} className="admin-input" required />
                  <input name="price" defaultValue={event.price} className="admin-input" required />
                  <input name="cta" defaultValue={event.cta} className="admin-input" required />
                  <input name="artist" defaultValue={event.artist || ""} className="admin-input" />
                  {/* <input name="image" defaultValue={event.image} className="admin-input" required /> */}
                  <input type="hidden" name="currentImage" value={event.image} />

                    <img
                        src={event.image}
                        alt={event.title}
                        className="h-full w-full rounded-xl object-cover"
                    />

                    <ImageUpload name="newImage" label="Upload New Event Image (Optional not Required)" />
                  <input name="ticketUrl" defaultValue={event.ticketUrl} className="admin-input" required />

                  <textarea
                    name="description"
                    defaultValue={event.description}
                    rows={4}
                    className="admin-input resize-none"
                    required
                  />

                  <div className="flex gap-3">
                    <button
                      disabled={loadingId === event._id}
                      className="rounded-full bg-amber-500 px-4 py-2 font-bold text-black disabled:opacity-50"
                    >
                      {loadingId === event._id ? "Saving..." : "Save"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="rounded-full bg-white/10 px-4 py-2 font-bold text-white"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-32 w-full rounded-xl object-cover"
                  />

                  <h3 className="mt-4 text-xl font-black text-white">
                    {event.title}
                  </h3>

                  <p className="mt-1 text-sm text-white/50">
                    {event.date ? new Date(event.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      timeZone: "UTC",
                    }) : ""}{" "}
                    • {event.time}
                  </p>

                  <p className="mt-3 text-sm text-white/50">
                    {event.description}
                  </p>

                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => setEditingId(event._id)}
                      className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-black"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(event._id)}
                      disabled={loadingId === event._id}
                      className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
                    >
                      {loadingId === event._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
}



