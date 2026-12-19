"use client";

export default function RecentActivities() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <h2 className="text-2xl font-bold mb-8">
        Recent Activities
      </h2>

      <div className="space-y-5">

        <div className="border-l-4 border-blue-600 pl-4">
          <h3 className="font-semibold">
            New News Added
          </h3>
          <p className="text-gray-500">
            Latest news article published.
          </p>
        </div>

        <div className="border-l-4 border-green-600 pl-4">
          <h3 className="font-semibold">
            New Publication Uploaded
          </h3>
          <p className="text-gray-500">
            Annual report uploaded.
          </p>
        </div>

        <div className="border-l-4 border-red-600 pl-4">
          <h3 className="font-semibold">
            New Tender Published
          </h3>
          <p className="text-gray-500">
            Procurement notice published.
          </p>
        </div>

      </div>

    </div>
  );
}