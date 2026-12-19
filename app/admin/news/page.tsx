"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

type NewsImage = {
  id: number;
  imageUrl: string;
};

type NewsItem = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  images: NewsImage[];
};

export default function NewsAdminPage() {
  const [newsList, setNewsList] =
    useState<NewsItem[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const [files, setFiles] =
    useState<FileList | null>(null);

  const [previewImages, setPreviewImages] =
    useState<string[]>([]);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [existingImages, setExistingImages] =
    useState<NewsImage[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] =
    useState("");

  const fileInputRef =
    useRef<HTMLInputElement>(null);

  async function fetchNews() {
    const res = await fetch("/api/news");
    const data = await res.json();
    setNewsList(data);
  }

  useEffect(() => {
    fetchNews();
  }, []);

  function resetForm() {
    setEditingId(null);

    setTitle("");
    setDescription("");

    setFiles(null);

    setPreviewImages([]);

    setExistingImages([]);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function startEdit(item: NewsItem) {
    setEditingId(item.id);

    setTitle(item.title);

    setDescription(item.description);

    setExistingImages(item.images);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleDeleteImage(
    imageId: number
  ) {
    if (
      !confirm("Delete this image?")
    ) {
      return;
    }

    const res = await fetch(
      "/api/news/image",
      {
        method: "DELETE",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          id: imageId,
        }),
      }
    );

    if (res.ok) {
      setExistingImages(
        existingImages.filter(
          (img) => img.id !== imageId
        )
      );

      fetchNews();
    }
  }

  async function handleSubmit() {
    if (
      !title.trim() ||
      !description.trim()
    ) {
      setError(
        "Title and Description are required."
      );
      return;
    }

    setLoading(true);

    let uploadedImages: string[] =
      existingImages.map(
        (img) => img.imageUrl
      );

    if (files && files.length > 0) {
      const formData =
        new FormData();

      Array.from(files).forEach(
        (file) => {
          formData.append(
            "files",
            file
          );
        }
      );

      const uploadRes =
        await fetch(
          "/api/upload/news",
          {
            method: "POST",
            body: formData,
          }
        );

      const uploaded =
        await uploadRes.json();

      uploadedImages = [
        ...uploadedImages,
        ...uploaded,
      ];
    }

    const method = editingId
      ? "PUT"
      : "POST";

    const body = editingId
      ? {
          id: editingId,
          title,
          description,
          images: uploadedImages,
        }
      : {
          title,
          description,
          images: uploadedImages,
        };

    const res = await fetch(
      "/api/news",
      {
        method,
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    setLoading(false);

    if (!res.ok) {
      setError("Operation failed");
      return;
    }

    setSuccess(
      editingId
        ? "News updated successfully."
        : "News published successfully."
    );

    resetForm();

    fetchNews();
  }

  async function handleDelete(
    id: number
  ) {
    if (
      !confirm(
        "Delete this article?"
      )
    ) {
      return;
    }

    const res = await fetch(
      "/api/news",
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
      fetchNews();
    }
  }

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Manage News
      </h1>

      <div className="bg-white p-6 rounded-xl shadow space-y-4">

        <h2 className="text-xl font-semibold">
          {editingId
            ? "Edit News"
            : "Publish News"}
        </h2>

        {error && (
          <div className="bg-red-100 p-3 rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 p-3 rounded">
            {success}
          </div>
        )}

        <input
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          placeholder="Title"
          className="border p-3 rounded w-full"
        />

        <textarea
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          rows={6}
          placeholder="Description"
          className="border p-3 rounded w-full"
        />

        {/* Existing Images */}

        {existingImages.length >
          0 && (
          <div>
            <h3 className="font-semibold mb-2">
              Existing Images
            </h3>

            <div className="flex flex-wrap gap-3">
              {existingImages.map(
                (img) => (
                  <div
                    key={img.id}
                    className="relative"
                  >
                    <img
                      src={
                        img.imageUrl
                      }
                      alt=""
                      className="w-32 h-32 object-cover rounded border"
                    />

                    <button
                      onClick={() =>
                        handleDeleteImage(
                          img.id
                        )
                      }
                      className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded"
                    >
                      X
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* Upload */}

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => {
            setFiles(
              e.target.files
            );

            const previews =
              Array.from(
                e.target.files || []
              ).map((file) =>
                URL.createObjectURL(
                  file
                )
              );

            setPreviewImages(
              previews
            );
          }}
          className="border p-2 w-full rounded"
        />

        {/* Preview */}

        {previewImages.length >
          0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {previewImages.map(
              (img, index) => (
                <img
                  key={index}
                  src={img}
                  alt=""
                  className="h-32 w-full object-cover rounded border"
                />
              )
            )}
          </div>
        )}

        <div className="flex gap-3">

          <button
            onClick={
              handleSubmit
            }
            disabled={loading}
            className="bg-blue-900 text-white px-5 py-2 rounded"
          >
            {loading
              ? "Saving..."
              : editingId
              ? "Update News"
              : "Publish News"}
          </button>

          {editingId && (
            <button
              onClick={
                resetForm
              }
              className="bg-gray-500 text-white px-5 py-2 rounded"
            >
              Cancel
            </button>
          )}

        </div>

      </div>

      {/* LIST */}

      <div className="space-y-5">

        {newsList.map(
          (item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow p-5"
            >

              <h3 className="font-bold text-xl">
                {item.title}
              </h3>

              <p className="mt-2 text-gray-600">
                {
                  item.description
                }
              </p>

              {item.images
                ?.length >
                0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.images.map(
                    (
                      img
                    ) => (
                      <img
                        key={
                          img.id
                        }
                        src={
                          img.imageUrl
                        }
                        alt=""
                        className="w-24 h-24 object-cover rounded border"
                      />
                    )
                  )}
                </div>
              )}

              <div className="mt-4 flex gap-3">

                <button
                  onClick={() =>
                    startEdit(
                      item
                    )
                  }
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(
                      item.id
                    )
                  }
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </div>

            </div>
          )
        )}

      </div>

    </div>
  );
}