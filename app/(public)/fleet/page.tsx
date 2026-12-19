export default function FleetPage() {
  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold mb-10">Our Fleet</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold">Heavy Freight Truck</h2>
            <p className="mt-3">Capacity: 40 Tons</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold">Container Transport</h2>
            <p className="mt-3">20ft &amp; 40ft Containers</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold">Relief Vehicle</h2>
            <p className="mt-3">Emergency Response Logistics</p>
          </div>
        </div>
      </div>
    </main>
  );
}
