"use client";

import { useEffect, useState } from "react";

type PremiumClient = {
  id: number;
  name: string | null;
  logo: string;
  category: string;
};

export default function PremiumClientsPage() {
  const [clients, setClients] = useState<PremiumClient[]>([]);
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [category, setCategory] = useState("FREIGHT");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadClients() {
    const res = await fetch("/api/premium-clients");
    const data = await res.json();
    setClients(data);
  }

  useEffect(() => {
    loadClients();
  }, []);

  async function saveClient() {
    try {
      setLoading(true);

      const formData = new FormData();

      if (editingId) {
        formData.append("id", editingId.toString());
      }

      formData.append("name", name);
      formData.append("category", category);

      if (file) {
        formData.append("file", file);
      }

      const method = editingId ? "PUT" : "POST";

      const res = await fetch("/api/premium-clients", {
        method,
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Failed");
        return;
      }

      setName("");
      setFile(null);
      setCategory("FREIGHT");
      setEditingId(null);

      loadClients();
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function deleteClient(id: number) {
    if (!confirm("Delete this client?")) return;

    await fetch("/api/premium-clients", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    loadClients();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Premium Clients
      </h1>

      <div className="bg-white p-6 rounded shadow space-y-4">

        <input
          className="border p-2 w-full rounded"
          placeholder="Client Name (Optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setFile(e.target.files?.[0] || null)
          }
        />

        <select
          className="border p-2 w-full rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="FREIGHT">
            Freight Premium Client
          </option>

          <option value="MAINTENANCE">
            Maintenance Premium Client
          </option>
        </select>

        <button
          onClick={saveClient}
          disabled={loading}
          className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-800"
        >
          {loading
            ? "Saving..."
            : editingId
            ? "Update Client"
            : "Create Client"}
        </button>
      </div>

      <div className="space-y-4">

        {clients.length === 0 && (
          <div className="bg-white p-6 rounded shadow text-gray-500">
            No clients found.
          </div>
        )}

        {clients.map((client) => (
          <div
            key={client.id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div className="flex items-center gap-4">

              <img
                src={client.logo}
                alt=""
                className="w-20 h-20 object-contain border rounded p-2"
              />

              <div>
                <h3 className="font-bold">
                  {client.name || "Unnamed Client"}
                </h3>

                <p className="text-sm text-gray-500">
                  {client.category}
                </p>
              </div>

            </div>

            <div className="flex gap-2">

              <button
                onClick={() => {
                  setEditingId(client.id);
                  setName(client.name || "");
                  setCategory(client.category);
                }}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteClient(client.id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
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