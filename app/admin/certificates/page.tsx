"use client";

import { useEffect, useState } from "react";

type Certificate = {
  id: number;
  title: string;
  image: string;
  issuedBy: string | null;
  createdAt: string;
};

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  const [title, setTitle] = useState("");
  const [issuedBy, setIssuedBy] = useState("");

  const [image, setImage] = useState<File | null>(null);

  const [editingId, setEditingId] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);

  async function loadCertificates() {
    const res = await fetch("/api/certificates");
    const data = await res.json();
    setCertificates(data);
  }

  useEffect(() => {
    loadCertificates();
  }, []);

  async function uploadImage() {
    if (!image) return "";

    const formData = new FormData();
    formData.append("image", image);

    const res = await fetch("/api/upload/certificate", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    return data.image;
  }

  async function saveCertificate() {
    if (!title) {
      alert("Certificate title is required.");
      return;
    }

    setLoading(true);

    let imageUrl = "";

    if (image) {
      imageUrl = await uploadImage();
    }

    const body = {
      id: editingId,
      title,
      image: imageUrl,
      issuedBy,
    };

    await fetch("/api/certificates", {
      method: editingId ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    resetForm();

    loadCertificates();

    setLoading(false);
  }

  function editCertificate(item: Certificate) {
    setEditingId(item.id);
    setTitle(item.title);
    setIssuedBy(item.issuedBy || "");
  }

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setIssuedBy("");
    setImage(null);
  }

  async function deleteCertificate(id: number) {
    if (!confirm("Delete this certificate?")) return;

    await fetch("/api/certificates", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    loadCertificates();
  }

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Manage Certificates
      </h1>

      <div className="bg-white rounded-lg shadow p-6 space-y-5">

        <input
          className="border rounded w-full p-3"
          placeholder="Certificate Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <input
          className="border rounded w-full p-3"
          placeholder="Issued By"
          value={issuedBy}
          onChange={(e)=>setIssuedBy(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e)=>{
            if(e.target.files){
              setImage(e.target.files[0]);
            }
          }}
        />

        <button
          onClick={saveCertificate}
          disabled={loading}
          className="bg-blue-900 text-white px-6 py-2 rounded"
        >
          {loading
            ? "Saving..."
            : editingId
            ? "Update Certificate"
            : "Add Certificate"}
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {certificates.map((certificate)=>(
          <div
            key={certificate.id}
            className="bg-white rounded-lg shadow overflow-hidden"
          >

            <img
              src={certificate.image}
              alt={certificate.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">

              <h2 className="text-xl font-semibold">
                {certificate.title}
              </h2>

              <p className="text-gray-600 mt-2">
                Issued By:
                {" "}
                {certificate.issuedBy || "-"}
              </p>

              <p className="text-sm text-gray-400 mt-2">
                {new Date(
                  certificate.createdAt
                ).toLocaleDateString()}
              </p>

              <div className="flex gap-3 mt-5">

                <button
                  onClick={()=>editCertificate(certificate)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={()=>deleteCertificate(certificate.id)}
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