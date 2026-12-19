interface Props {
  stats: any;
}

export default function DashboardStats({
  stats,
}: Props) {
  const cards = [
    {
      title: "News",
      value: stats.news,
    },
    {
      title: "Publications",
      value: stats.publications,
    },
    {
      title: "Vacancies",
      value: stats.vacancies,
    },
    {
      title: "Tenders",
      value: stats.tenders,
    },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-2xl shadow p-8"
        >
          <h3 className="text-gray-500">
            {card.title}
          </h3>

          <p className="text-5xl font-bold mt-3">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}