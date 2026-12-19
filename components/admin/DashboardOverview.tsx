interface Props {
  stats: {
    news: number;
    publications: number;
    vacancies: number;
    tenders: number;
    certificates: number;
    users: number;
    messages: number;
    visitors: number;
  };
}

export default function DashboardOverview({
  stats,
}: Props) {
  return (
    <div className="grid lg:grid-cols-4 gap-6">

      <div className="bg-white rounded-2xl shadow p-6">
        <p className="text-gray-500">Visitors</p>
        <h2 className="text-4xl font-bold">
          {stats.visitors}
        </h2>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <p className="text-gray-500">Users</p>
        <h2 className="text-4xl font-bold">
          {stats.users}
        </h2>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <p className="text-gray-500">Messages</p>
        <h2 className="text-4xl font-bold">
          {stats.messages}
        </h2>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <p className="text-gray-500">Certificates</p>
        <h2 className="text-4xl font-bold">
          {stats.certificates}
        </h2>
      </div>

    </div>
  );
}