"use client";

import { useEffect, useState } from "react";

export default function HeroContentForm() {
  const [title, setTitle] =
    useState("");

  const [subtitle, setSubtitle] =
    useState("");

  async function load() {
    const res =
      await fetch("/api/hero-content");

    const data =
      await res.json();

    if (data) {
      setTitle(data.title);
      setSubtitle(
        data.subtitle || ""
      );
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save() {
    await fetch(
      "/api/hero-content",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          title,
          subtitle,
        }),
      }
    );

    alert("Saved");
  }

  return (
    <div className="bg-white p-6 rounded shadow">

      <h2 className="text-2xl font-bold mb-6">
        Hero Content
      </h2>

      <input
        value={title}
        onChange={(e) =>
          setTitle(
            e.target.value
          )
        }
        placeholder="Title"
        className="border p-3 rounded w-full mb-4"
      />

      <textarea
        rows={4}
        value={subtitle}
        onChange={(e) =>
          setSubtitle(
            e.target.value
          )
        }
        placeholder="Subtitle"
        className="border p-3 rounded w-full mb-4"
      />

      <button
        onClick={save}
        className="bg-blue-900 text-white px-5 py-2 rounded"
      >
        Save Content
      </button>

    </div>
  );
}