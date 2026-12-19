"use client";

import { useEffect, useRef, useState } from "react";

type Tender = {
  id: number;
  title: string;
  tenderNumber: string;
  description: string;
  openingDate: string;
  closingDate: string;
  eligibilityCriteria: string;
  contactInformation: string;
  document?: string;
  createdAt: string;
};

export default function TendersClient() {
  const [tenders, setTenders] = useState<Tender[]>([]);

  const [title, setTitle] = useState("");
  const [tenderNumber, setTenderNumber] = useState("");
  const [description, setDescription] = useState("");
  const [openingDate, setOpeningDate] = useState("");
  const [closingDate, setClosingDate] = useState("");
  const [eligibilityCriteria, setEligibilityCriteria] = useState("");
  const [contactInformation, setContactInformation] = useState("");

  const [file, setFile] = useState<File | null>(null);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const fileRef = useRef<HTMLInputElement>(null);

  async function fetchTenders() {
    const res = await fetch("/api/tenders");
    const data = await res.json();
    setTenders(data);
  }

  useEffect(() => {
    fetchTenders();
  }, []);

  function resetForm() {
    setEditingId(null);

    setTitle("");
    setTenderNumber("");
    setDescription("");
    setOpeningDate("");
    setClosingDate("");
    setEligibilityCriteria("");
    setContactInformation("");

    setFile(null);

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  }

  function startEdit(item: Tender) {
    setEditingId(item.id);

    setTitle(item.title);
    setTenderNumber(item.tenderNumber);
    setDescription(item.description);

    setOpeningDate(item.openingDate.split("T")[0]);
    setClosingDate(item.closingDate.split("T")[0]);

    setEligibilityCriteria(item.eligibilityCriteria);
    setContactInformation(item.contactInformation);
  }

  async function handleSubmit() {
    if (
      !title ||
      !tenderNumber ||
      !description ||
      !openingDate ||
      !closingDate ||
      !eligibilityCriteria ||
      !contactInformation
    ) {
      setError("Please fill all required fields.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      let documentUrl = "";

      if (file) {
        const formData = new FormData();
        formData.append("file", file);

        const uploadRes = await fetch("/api/upload/tenders", {
          method: "POST",
          body: formData,
        });

        const uploadData = await uploadRes.json();

        documentUrl = uploadData.fileUrl;
      }

      const body = {
        id: editingId,
        title,
        tenderNumber,
        description,
        openingDate,
        closingDate,
        eligibilityCriteria,
        contactInformation,
        document: documentUrl,
      };

      const res = await fetch("/api/tenders", {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error();

      setSuccess(
        editingId
          ? "Tender updated successfully."
          : "Tender published successfully."
      );

      resetForm();
      fetchTenders();
    } catch {
      setError("Failed to save tender.");
    }

    setLoading(false);
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this tender?")) return;

    await fetch("/api/tenders", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    fetchTenders();
  }

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Manage Tenders
      </h1>

      <div className="bg-white p-6 rounded shadow space-y-4">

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
          placeholder="Tender Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 w-full rounded"
          placeholder="Tender Number"
          value={tenderNumber}
          onChange={(e) => setTenderNumber(e.target.value)}
        />

        <textarea
          rows={5}
          className="border p-2 w-full rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="grid md:grid-cols-2 gap-4">

          <div>
            <label>Opening Date</label>
            <input
              type="date"
              className="border p-2 w-full rounded"
              value={openingDate}
              onChange={(e) =>
                setOpeningDate(e.target.value)
              }
            />
          </div>

          <div>
            <label>Closing Date</label>
            <input
              type="date"
              className="border p-2 w-full rounded"
              value={closingDate}
              onChange={(e) =>
                setClosingDate(e.target.value)
              }
            />
          </div>

        </div>

        <textarea
          rows={4}
          className="border p-2 w-full rounded"
          placeholder="Eligibility Criteria"
          value={eligibilityCriteria}
          onChange={(e) =>
            setEligibilityCriteria(e.target.value)
          }
        />

        <textarea
          rows={3}
          className="border p-2 w-full rounded"
          placeholder="Contact Information"
          value={contactInformation}
          onChange={(e) =>
            setContactInformation(e.target.value)
          }
        />

        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) =>
            setFile(e.target.files?.[0] ?? null)
          }
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-900 text-white px-4 py-2 rounded"
        >
          {loading
            ? "Saving..."
            : editingId
            ? "Update Tender"
            : "Publish Tender"}
        </button>

      </div>

      {tenders.map((item) => (
        <div
          key={item.id}
          className="bg-white p-5 rounded shadow"
        >
          <h3 className="font-bold text-xl">
            {item.title}
          </h3>

          <p className="text-sm text-gray-500">
            Tender No: {item.tenderNumber}
          </p>

          <div className="flex gap-2 mt-4">
            <button
              onClick={() => startEdit(item)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(item.id)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}