"use client";

import { useState, useEffect } from "react";

type Vacancy = {
  id: number;
  title: string;
  description: string;
  location: string;
  deadline: string;
  createdAt: string;
};

export default function VacanciesClient() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [deadline, setDeadline] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchVacancies() {
    const res = await fetch("/api/vacancies");
    const data = await res.json();
    setVacancies(data);
  }

  useEffect(() => {
    fetchVacancies();
  }, []);

  function startEdit(item: Vacancy) {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
    setLocation(item.location);
    setDeadline(item.deadline.split("T")[0]);
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setLocation("");
    setDeadline("");
    setError("");
  }

  async function handleSubmit() {
    if (!title.trim() || !description.trim() || !location.trim() || !deadline) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);
    setError("");

    const method = editingId ? "PUT" : "POST";
    const body = editingId
      ? { id: editingId, title, description, location, deadline }
      : { title, description, location, deadline };

    const res = await fetch("/api/vacancies", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Something went wrong.");
      return;
    }

    cancelEdit();
    fetchVacancies();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this vacancy?")) return;

    const res = await fetch("/api/vacancies", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    if (res.ok) fetchVacancies();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Manage Vacancies</h1>

      {/* FORM */}
      <div className="bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-lg font-semibold">
          {editingId ? "Edit Vacancy" : "Post New Vacancy"}
        </h2>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <input
          className="border p-2 w-full rounded"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 w-full rounded"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <div>
          <label className="text-sm text-gray-600 block mb-1">Application Deadline</label>
          <input
            type="date"
            className="border p-2 w-full rounded"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>

        <textarea
          className="border p-2 w-full rounded"
          placeholder="Job Description"
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 disabled:opacity-50"
          >
            {loading ? "Saving..." : editingId ? "Update" : "Post Vacancy"}
          </button>

          {editingId && (
            <button
              onClick={cancelEdit}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* VACANCIES LIST */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Current Openings</h2>

        {vacancies.length === 0 && (
          <p className="text-gray-500">No vacancies posted yet.</p>
        )}

        {vacancies.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded shadow flex justify-between items-start gap-4">
            <div>
              <h3 className="font-bold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.location}</p>
              <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
              <p className="text-xs text-gray-400 mt-1">
                Deadline: {new Date(item.deadline).toLocaleDateString()}
              </p>
            </div>

            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => startEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
