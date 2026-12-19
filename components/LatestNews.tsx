export default function LatestNews() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Latest News</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* News items will be populated dynamically */}
          <article className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-500 mb-2">June 21, 2026</p>
            <h3 className="text-xl font-semibold mb-2">News Article Title</h3>
            <p className="text-gray-600">A brief summary of the news article goes here.</p>
            <a href="/news" className="text-blue-600 hover:underline mt-4 inline-block">
              Read more →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
