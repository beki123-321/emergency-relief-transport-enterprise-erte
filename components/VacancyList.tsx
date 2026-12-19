export default function VacancyList() {
  return (
    <div className="space-y-4">
      {/* Vacancy items will be populated dynamically */}
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        <h3 className="text-xl font-semibold">Job Title</h3>
        <p className="text-gray-500 text-sm mt-1">Location · Full-time</p>
        <p className="text-gray-600 mt-3">Brief description of the role and responsibilities.</p>
        <a href="#" className="mt-4 inline-block text-blue-600 hover:underline font-semibold">
          Apply Now →
        </a>
      </div>
    </div>
  );
}
