import { prisma } from "@/lib/prisma";
import { getUserServer } from "@/lib/server/getUserServer";

import DashboardOverview from "@/components/admin/DashboardOverview";
import DashboardStats from "@/components/admin/DashboardStats";
import DashboardCharts from "@/components/admin/DashboardCharts";
import RecentActivities from "@/components/admin/RecentActivities";

export default async function AdminDashboard() {
  const user = await getUserServer();

  const role = user?.role;

  const [
    news,
    publications,
    vacancies,
    tenders,
    certificates,
    users,
    messages,
    visitors,
  ] = await Promise.all([
    prisma.news.count(),
    prisma.publication.count(),
    prisma.vacancy.count(),
    prisma.tender.count(),
    prisma.certificate.count(),
    prisma.user.count(),
    prisma.contactMessage.count(),
    prisma.websiteVisitor.count(),
  ]);

  const stats = {
    news,
    publications,
    vacancies,
    tenders,
    certificates,
    users,
    messages,
    visitors,
  };

  return (
    <div className="space-y-8 p-8 bg-slate-50 min-h-screen">

      <div>
        <h1 className="text-4xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to Elet Derash Transport Enterprise CMS
        </p>
      </div>

      {/* SUPER ADMIN */}
      {role === "SUPER_ADMIN" && (
        <>
          <DashboardOverview stats={stats} />

          <DashboardStats stats={stats} />

          <DashboardCharts />

          <RecentActivities />
        </>
      )}

      {/* COMMUNICATION ADMIN */}
      {role === "COMMUNICATION_ADMIN" && (
        <>
          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-white rounded-2xl shadow p-8">
              <h2 className="text-lg font-semibold text-gray-500">
                News Articles
              </h2>

              <p className="text-5xl font-bold text-blue-700 mt-4">
                {news}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow p-8">
              <h2 className="text-lg font-semibold text-gray-500">
                Publications
              </h2>

              <p className="text-5xl font-bold text-green-700 mt-4">
                {publications}
              </p>
            </div>

          </div>

          <RecentActivities />
        </>
      )}
    </div>
  );
}