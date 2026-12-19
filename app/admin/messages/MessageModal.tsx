"use client";

import { X, Mail, User, Calendar, Tag } from "lucide-react";

type Message = {
  id: number;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
};

export default function MessageModal({
  message,
  onClose,
}: {
  message: Message;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-5">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden">

        {/* Header */}

        <div className="bg-blue-700 text-white p-6 flex justify-between items-center">

          <div>
            <h2 className="text-2xl font-bold">
              Contact Message
            </h2>

            <p className="text-blue-100">
              View complete message
            </p>
          </div>

          <button
            onClick={onClose}
            className="hover:bg-blue-800 rounded-full p-2"
          >
            <X size={24} />
          </button>

        </div>

        {/* Body */}

        <div className="p-8 space-y-6">

          <div className="grid md:grid-cols-2 gap-5">

            <div className="flex items-center gap-3">

              <User className="text-blue-600" />

              <div>

                <p className="text-gray-500 text-sm">
                  Sender
                </p>

                <h3 className="font-semibold">
                  {message.fullName}
                </h3>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <Mail className="text-green-600" />

              <div>

                <p className="text-gray-500 text-sm">
                  Email
                </p>

                <h3 className="font-semibold break-all">
                  {message.email}
                </h3>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <Tag className="text-purple-600" />

              <div>

                <p className="text-gray-500 text-sm">
                  Subject
                </p>

                <h3 className="font-semibold">
                  {message.subject}
                </h3>

              </div>

            </div>

            <div className="flex items-center gap-3">

              <Calendar className="text-orange-600" />

              <div>

                <p className="text-gray-500 text-sm">
                  Received
                </p>

                <h3 className="font-semibold">
                  {new Date(
                    message.createdAt
                  ).toLocaleString()}
                </h3>

              </div>

            </div>

          </div>

          <div>

            <h4 className="font-bold text-lg mb-3">
              Message
            </h4>

            <div className="bg-slate-100 rounded-xl p-6 whitespace-pre-wrap leading-8 text-gray-700">
              {message.message}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}