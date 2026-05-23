"use client";

import { useState } from "react";
import { ImageUpload } from "./ImageUpload";
import { useRouter } from "next/navigation";

export function ArtistForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const image = formData.get("image");

    if (!image) {
      alert("Please upload an artist image");
      setLoading(false);
      return;
    }

    const payload = {
      name: formData.get("name"),
      bio: formData.get("bio"),
      image,
    };

    const res = await fetch("/api/artists", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (res.ok) {
      form.reset();
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <input
        name="name"
        placeholder="Artist name"
        className="admin-input"
        required
      />

      <ImageUpload name="image" label="Artist Image" />

      <textarea
        name="bio"
        placeholder="Artist bio"
        rows={5}
        className="admin-input resize-none"
        required
      />

      <button
        disabled={loading}
        className="rounded-full bg-rose px-5 py-3 font-bold text-white transition hover:bg-cocoa disabled:opacity-50"
      >
        {loading ? "Saving..." : "Add Artist"}
      </button>
    </form>
  );
}

