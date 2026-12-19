"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

export default function HeroImagesManager() {
  const [images, setImages] =
    useState<any[]>([]);

  const [file, setFile] =
    useState<File | null>(null);

  const fileRef =
    useRef<HTMLInputElement>(null);

  async function load() {
    const res =
      await fetch("/api/hero-images");

    const data =
      await res.json();

    setImages(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function upload() {
    if (!file) return;

    const fd =
      new FormData();

    fd.append(
      "file",
      file
    );

    const uploadRes =
      await fetch(
        "/api/upload/hero",
        {
          method: "POST",
          body: fd,
        }
      );

    const uploadData =
      await uploadRes.json();

    await fetch(
      "/api/hero-images",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          image:
            uploadData.imageUrl,
        }),
      }
    );

    setFile(null);

    if (fileRef.current) {
      fileRef.current.value = "";
    }

    load();
  }

  async function remove(
    id: number
  ) {
    await fetch(
      "/api/hero-images",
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

    load();
  }

  return (
    <div className="bg-white p-6 rounded shadow">

      <h2 className="text-2xl font-bold mb-6">
        Hero Images
      </h2>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={(e) =>
          setFile(
            e.target.files?.[0] ||
              null
          )
        }
      />

      <button
        onClick={upload}
        className="ml-3 bg-blue-900 text-white px-4 py-2 rounded"
      >
        Upload
      </button>

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        {images.map((img) => (
          <div
            key={img.id}
            className="border rounded overflow-hidden"
          >

            <img
              src={img.image}
              alt=""
              className="h-56 w-full object-cover"
            />

            <button
              onClick={() =>
                remove(
                  img.id
                )
              }
              className="w-full bg-red-600 text-white py-2"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}