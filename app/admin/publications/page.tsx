"use client";

import { useEffect, useState } from "react";

type Publication = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  files: {
    id: number;
    fileUrl: string;
  }[];
};

export default function PublicationsAdminPage() {
  const [publications, setPublications] = useState<Publication[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);

  async function loadData() {
    const res = await fetch("/api/publications");
    const data = await res.json();
    setPublications(data);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function uploadPDFs() {
    if (!selectedFiles) return [];

    const form = new FormData();

    for (let i = 0; i < selectedFiles.length; i++) {
      form.append("files", selectedFiles[i]);
    }

    const res = await fetch("/api/upload/publication", {
      method: "POST",
      body: form,
    });

    return await res.json();
  }

  async function savePublication() {
    setLoading(true);

    const uploadedFiles = await uploadPDFs();

    const body = {
      id: editingId,
      title,
      description,
      files: uploadedFiles,
    };

    await fetch("/api/publications", {
      method: editingId ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    setTitle("");
    setDescription("");
    setSelectedFiles(null);
    setEditingId(null);

    loadData();

    setLoading(false);
  }

  async function deletePublication(id: number) {
    if (!confirm("Delete this publication?")) return;

    await fetch("/api/publications", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    loadData();
  }

  function edit(item: Publication) {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
  }

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Manage Publications
      </h1>

      <div className="bg-white rounded-lg shadow p-6 space-y-5">

        <input
          placeholder="Publication Title"
          className="border rounded w-full p-3"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <textarea
          rows={5}
          placeholder="Publication Description"
          className="border rounded w-full p-3"
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
        />

        <input
          type="file"
          accept=".pdf"
          multiple
          onChange={(e)=>setSelectedFiles(e.target.files)}
        />

        <button
          onClick={savePublication}
          disabled={loading}
          className="bg-blue-900 text-white px-6 py-2 rounded"
        >
          {loading
            ? "Saving..."
            : editingId
            ? "Update Publication"
            : "Publish"}
        </button>

      </div>

      <div className="space-y-5">

        {publications.map((publication)=>(
          <div
            key={publication.id}
            className="bg-white rounded-lg shadow p-5"
          >

            <div className="flex justify-between">

              <div>

                <h2 className="text-xl font-semibold">
                  {publication.title}
                </h2>

                <p className="text-gray-600 mt-2">
                  {publication.description}
                </p>

                <p className="text-xs text-gray-400 mt-3">
                  {new Date(publication.createdAt).toLocaleDateString()}
                </p>

                <div className="mt-4 space-y-2">

                  {publication.files.map((file)=>(
                    <div key={file.id}>

                      <a
                        href={file.fileUrl}
                        target="_blank"
                        className="text-blue-700 underline"
                      >
                        📄 View PDF
                      </a>

                    </div>
                  ))}

                </div>

              </div>

              <div className="flex flex-col gap-2">

                <button
                  onClick={()=>edit(publication)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={()=>deletePublication(publication.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded"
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