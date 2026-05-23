"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUpload } from "./ImageUpload";

type Artist = {
  _id: string;
  name: string;
  bio: string;
  image: string;
};

export function ManageArtists({ artists }: { artists: Artist[] }) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    const confirmed = confirm("Are you sure you want to delete this artist?");
    if (!confirmed) return;

    setLoadingId(id);

    await fetch(`/api/artists/${id}`, {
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
      name: formData.get("name"),
      bio: formData.get("bio"),
      image: formData.get("newImage") || formData.get("currentImage"),
    };

    await fetch(`/api/artists/${id}`, {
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
        Manage Featured Artists
      </h2>

      <div className="mt-6 grid gap-5">
        {artists.length === 0 ? (
          <p className="text-white/40">No artists yet.</p>
        ) : (
          artists.map((artist) => (
            <div
              key={artist._id}
              className="rounded-2xl border border-white/10 bg-black/40 p-4"
            >
              {editingId === artist._id ? (
                <form
                  onSubmit={(e) => handleUpdate(e, artist._id)}
                  className="grid gap-4"
                >
                  <input
                    name="name"
                    defaultValue={artist.name}
                    className="admin-input"
                    required
                  />

                  {/* <input
                    name="image"
                    defaultValue={artist.image}
                    className="admin-input"
                    required
                  /> */}
                  
                  <input type="hidden" name="currentImage" value={artist.image} />

                    <img
                        src={artist.image}
                        alt={artist.name}
                        className="h-32 w-full rounded-xl object-cover"
                    />

                  <ImageUpload name="newImage" label="Upload New Artist Image (Optional not Required)" />

                  <textarea
                    name="bio"
                    defaultValue={artist.bio}
                    rows={5}
                    className="admin-input resize-none"
                    required
                  />

                  <div className="flex gap-3">
                    <button
                      disabled={loadingId === artist._id}
                      className="rounded-full bg-amber-500 px-4 py-2 font-bold text-black disabled:opacity-50"
                    >
                      {loadingId === artist._id ? "Saving..." : "Save"}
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
                    src={artist.image}
                    alt={artist.name}
                    className="h-32 w-full rounded-xl object-cover"
                  />

                  <h3 className="mt-4 text-xl font-black text-white">
                    {artist.name}
                  </h3>

                  <p className="mt-3 text-sm text-white/50">
                    {artist.bio.slice(0, 140)}
                    {artist.bio.length > 140 ? "..." : ""}
                  </p>

                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => setEditingId(artist._id)}
                      className="rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-black"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(artist._id)}
                      disabled={loadingId === artist._id}
                      className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
                    >
                      {loadingId === artist._id ? "Deleting..." : "Delete"}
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





