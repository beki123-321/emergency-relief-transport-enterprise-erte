"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

type HeroSlide = {
  id: number;
  title: string;
  subtitle: string | null;
  image: string;
  isActive: boolean;
};

export default function HeroClient() {
  const [slides, setSlides] =
    useState<HeroSlide[]>([]);

  const [title, setTitle] =
    useState("");

  const [subtitle, setSubtitle] =
    useState("");

  const [isActive, setIsActive] =
    useState(true);

  const [file, setFile] =
    useState<File | null>(null);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const fileRef =
    useRef<HTMLInputElement>(null);

  async function fetchSlides() {
    const res =
      await fetch("/api/hero");

    const data =
      await res.json();

    setSlides(data);
  }

  useEffect(() => {
    fetchSlides();
  }, []);

  function resetForm() {
    setEditingId(null);

    setTitle("");
    setSubtitle("");

    setIsActive(true);

    setFile(null);

    setError("");
    setSuccess("");

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  }

  function startEdit(
    slide: HeroSlide
  ) {
    setEditingId(slide.id);

    setTitle(slide.title);

    setSubtitle(
      slide.subtitle || ""
    );

    setIsActive(
      slide.isActive
    );
  }

  async function saveSlide() {
    if (!title.trim()) {
      setError(
        "Title is required"
      );
      return;
    }

    setLoading(true);

    setError("");
    setSuccess("");

    try {
      let imageUrl = "";

      if (file) {
        const formData =
          new FormData();

        formData.append(
          "file",
          file
        );

        const uploadRes =
          await fetch(
            "/api/upload/hero",
            {
              method: "POST",
              body: formData,
            }
          );

        const uploadData =
          await uploadRes.json();

        imageUrl =
          uploadData.imageUrl;
      }

      const method =
        editingId
          ? "PUT"
          : "POST";

      const body =
        editingId
          ? {
              id: editingId,
              title,
              subtitle,
              image: imageUrl,
              isActive,
            }
          : {
              title,
              subtitle,
              image: imageUrl,
              isActive,
            };

      const res =
        await fetch(
          "/api/hero",
          {
            method,
            headers: {
              "Content-Type":
                "application/json",
            },
            body:
              JSON.stringify(
                body
              ),
          }
        );

      if (!res.ok) {
        throw new Error();
      }

      setSuccess(
        editingId
          ? "Slide updated"
          : "Slide created"
      );

      resetForm();

      fetchSlides();
    } catch {
      setError(
        "Failed to save slide"
      );
    }

    setLoading(false);
  }

  async function deleteSlide(
    id: number
  ) {
    if (
      !confirm(
        "Delete this slide?"
      )
    ) {
      return;
    }

    const res =
      await fetch(
        "/api/hero",
        {
          method: "DELETE",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            id,
          }),
        }
      );

    if (res.ok) {
      fetchSlides();
    }
  }

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Manage Hero Slides
      </h1>

      <div className="bg-white p-6 rounded shadow space-y-4">

        <h2 className="font-semibold text-lg">
          {editingId
            ? "Edit Slide"
            : "Create Slide"}
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded">
            {success}
          </div>
        )}

        <input
          className="border p-2 w-full rounded"
          placeholder="Title"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
        />

        <textarea
          rows={3}
          className="border p-2 w-full rounded"
          placeholder="Subtitle"
          value={subtitle}
          onChange={(e) =>
            setSubtitle(
              e.target.value
            )
          }
        />

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setFile(
              e.target
                .files?.[0] ||
                null
            )
          }
        />

        <label className="flex items-center gap-2">

          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) =>
              setIsActive(
                e.target.checked
              )
            }
          />

          Active Slide

        </label>

        <div className="flex gap-3">

          <button
            onClick={saveSlide}
            disabled={loading}
            className="bg-blue-900 text-white px-4 py-2 rounded"
          >
            {loading
              ? "Saving..."
              : editingId
              ? "Update"
              : "Create"}
          </button>

          {editingId && (
            <button
              onClick={
                resetForm
              }
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}

        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {slides.map((slide) => (
          <div
            key={slide.id}
            className="bg-white rounded shadow overflow-hidden"
          >

            {slide.image ? (
              <img
                src={slide.image}
                alt=""
                className="h-56 w-full object-cover"
              />
            ) : (
              <div className="h-56 w-full bg-gray-200 flex items-center justify-center text-gray-500">
                No Image
              </div>
            )}

            <div className="p-5">

              <h3 className="font-bold text-xl">
                {slide.title}
              </h3>

              <p className="mt-2 text-gray-600">
                {slide.subtitle}
              </p>

              <div className="mt-3">

                {slide.isActive ? (
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                    Active
                  </span>
                ) : (
                  <span className="bg-red-100 text-red-700 px-2 py-1 rounded text-sm">
                    Inactive
                  </span>
                )}

              </div>

              <div className="flex gap-2 mt-4">

                <button
                  onClick={() =>
                    startEdit(
                      slide
                    )
                  }
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteSlide(
                      slide.id
                    )
                  }
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}