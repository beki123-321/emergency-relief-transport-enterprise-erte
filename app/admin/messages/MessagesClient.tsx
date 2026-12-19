"use client";
import MessageModal from "./MessageModal";

import { useMemo, useState } from "react";
import {
  Eye,
  Trash2,
  Mail,
  MailOpen,
  Search,
} from "lucide-react";

type Message = {
  id: number;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export default function MessagesClient({
  initialMessages,
}: {
  initialMessages: Message[];
}) {
  const [messages, setMessages] =
    useState(initialMessages);

  const [search, setSearch] =
    useState("");

  const [selected, setSelected] =
    useState<Message | null>(null);

  const [deleteId, setDeleteId] =
    useState<number | null>(null);

  const filtered = useMemo(() => {
    return messages.filter((m) =>
      (
        m.fullName +
        m.email +
        m.subject +
        m.message
      )
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [messages, search]);

  const stats = {
    total: messages.length,
    unread: messages.filter(
      (m) => !m.isRead
    ).length,
    read: messages.filter(
      (m) => m.isRead
    ).length,
  };

  async function toggleRead(
    id: number
  ) {
    const res = await fetch(
      "/api/contact-messages",
      {
        method: "PUT",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({ id }),
      }
    );

    if (!res.ok) return;

    setMessages((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              isRead: !m.isRead,
            }
          : m
      )
    );
  }

  async function remove() {
    if (!deleteId) return;

    const res = await fetch(
      "/api/contact-messages",
      {
        method: "DELETE",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          id: deleteId,
        }),
      }
    );

    if (!res.ok) return;

    setMessages((prev) =>
      prev.filter(
        (m) => m.id !== deleteId
      )
    );

    setDeleteId(null);
  }
  const [selectedMessage, setSelectedMessage] =
  useState<any>(null);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Contact Messages
          </h1>

          <p className="text-gray-500 mt-2">
            Manage customer enquiries and
            feedback.
          </p>
        </div>

        <div className="relative w-full lg:w-96">

          <Search
            className="absolute left-4 top-3.5 text-gray-400"
            size={20}
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search..."
            className="w-full rounded-xl border border-slate-300 pl-11 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-600">
          <p className="text-gray-500">
            Total Messages
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {stats.total}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-orange-500">
          <p className="text-gray-500">
            Unread
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {stats.unread}
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-600">
          <p className="text-gray-500">
            Read
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {stats.read}
          </h2>
        </div>

      </div>

      {/* Table */}

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="text-left px-6 py-4">
                  Sender
                </th>

                <th className="text-left px-6 py-4">
                  Subject
                </th>

                <th className="text-left px-6 py-4">
                  Date
                </th>

                <th className="text-center px-6 py-4">
                  Status
                </th>

                <th className="text-center px-6 py-4">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className="border-t hover:bg-slate-50 transition"
                >
                  <td className="px-6 py-5">
                    <div className="font-semibold">
                      {item.fullName}
                    </div>

                    <div className="text-sm text-gray-500">
                      {item.email}
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    {item.subject}
                  </td>

                  <td className="px-6 py-5">
                    {new Date(
                      item.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td className="text-center px-6 py-5">
                    {item.isRead ? (
                      <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1 text-green-700">
                        <MailOpen size={16} />
                        Read
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1 text-orange-700">
                        <Mail size={16} />
                        Unread
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() =>
                          setSelected(item)
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-2"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() =>
                          toggleRead(item.id)
                        }
                        className="bg-amber-500 hover:bg-amber-600 text-white rounded-lg p-2"
                      >
                        {item.isRead ? (
                          <Mail size={18} />
                        ) : (
                          <MailOpen size={18} />
                        )}
                      </button>

                      <button
                        onClick={() =>
                          setDeleteId(item.id)
                        }
                        className="bg-red-600 hover:bg-red-700 text-white rounded-lg p-2"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

        
      </div>
            {/* Empty State */}

      {filtered.length === 0 && (
        <div className="bg-white rounded-3xl shadow-xl p-16 text-center">
          <Mail className="mx-auto h-16 w-16 text-gray-300" />
          <h3 className="mt-4 text-2xl font-bold text-gray-700">
            No Messages Found
          </h3>
          <p className="mt-2 text-gray-500">
            There are no contact messages matching your search.
          </p>
        </div>
      )}

      {/* View Message Modal */}

      {selected && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-5">

          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in duration-300">

            <div className="bg-blue-700 text-white px-8 py-5 flex justify-between items-center">

              <div>
                <h2 className="text-2xl font-bold">
                  Contact Message
                </h2>

                <p className="text-blue-100 text-sm">
                  Received from website visitor
                </p>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="text-3xl leading-none hover:opacity-70"
              >
                ×
              </button>

            </div>

            <div className="p-8 space-y-6">

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <p className="text-gray-500 text-sm">
                    Full Name
                  </p>

                  <h3 className="font-semibold text-lg">
                    {selected.fullName}
                  </h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    Email
                  </p>

                  <h3 className="font-semibold text-lg">
                    {selected.email}
                  </h3>
                </div>

              </div>

              <div>

                <p className="text-gray-500 text-sm">
                  Subject
                </p>

                <h3 className="font-semibold text-xl mt-1">
                  {selected.subject}
                </h3>

              </div>

              <div>

                <p className="text-gray-500 text-sm mb-2">
                  Message
                </p>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 whitespace-pre-wrap leading-8 text-gray-700">
                  {selected.message}
                </div>

              </div>

              <div className="flex justify-end gap-4 pt-3">

                <button
                  onClick={() => setSelected(null)}
                  className="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300"
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

      {/* Delete Modal */}

      {deleteId && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">

          <div className="bg-white rounded-2xl shadow-2xl p-8 w-[420px]">

            <h2 className="text-2xl font-bold mb-3">
              Delete Message
            </h2>

            <p className="text-gray-600">
              Are you sure you want to permanently delete this
              contact message?
            </p>

            <div className="flex justify-end gap-4 mt-8">

              <button
                onClick={() => setDeleteId(null)}
                className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={remove}
                className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white"
              >
                Delete
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}