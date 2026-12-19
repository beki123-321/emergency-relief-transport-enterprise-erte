import LogoutButton from "../../components/LogoutButton";
import { getUserServer } from "@/lib/server/getUserServer";
import { formatRole } from "@/lib/formatRole";
import { permissions } from "@/lib/permissions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserServer();
  const role = (user?.role as keyof typeof permissions) ?? null;
  const email = (user?.email as string) ?? "";

  return (
    <div className="flex-1 flex flex-col ml-72">

      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 w-72 h-screen bg-slate-950 text-white p-6 flex flex-col">

        <h1 className="text-xl font-bold mb-8">
          ICT ADMIN PANEL
        </h1>

        <nav className="flex flex-col gap-3 text-sm">

  {/* Dashboard */}
  {role && permissions[role]?.includes("dashboard") && (
    <a
      href="/admin"
      className="hover:text-slate-300 transition-colors"
    >
      Dashboard
    </a>
  )}

  {/* News */}
  {role && permissions[role]?.includes("news") && (
    <a
      href="/admin/news"
      className="hover:text-slate-300 transition-colors"
    >
      Manage News
    </a>
  )}

  {/* Publications */}
  {role && permissions[role]?.includes("publications") && (
    <a
      href="/admin/publications"
      className="hover:text-slate-300 transition-colors"
    >
      Manage Publications
    </a>
  )}

  {/* Vacancies */}
  {role && permissions[role]?.includes("vacancies") && (
    <a
      href="/admin/vacancies"
      className="hover:text-slate-300 transition-colors"
    >
      Manage Vacancies
    </a>
  )}

  {/* Tenders */}
  {role && permissions[role]?.includes("tenders") && (
    <a
      href="/admin/tenders"
      className="hover:text-slate-300 transition-colors"
    >
      Manage Tenders
    </a>
  )}

  <hr className="border-slate-700 my-2" />

  {/* Hero */}
  {role && permissions[role]?.includes("hero") && (
    <a
      href="/admin/hero"
      className="hover:text-slate-300 transition-colors"
    >
      Manage Hero Slides
    </a>
  )}

  {/* Certificates */}
  {role && permissions[role]?.includes("certificates") && (
    <a
      href="/admin/certificates"
      className="hover:text-slate-300 transition-colors"
    >
      Manage Certificates
    </a>
  )}

  {/* Premium Clients */}
  {role && permissions[role]?.includes("premium-clients") && (
    <a
      href="/admin/premium-clients"
      className="hover:text-slate-300 transition-colors"
    >
      Premium Clients
    </a>
  )}

  {/* Users */}
  {role && permissions[role]?.includes("users") && (
    <a
      href="/admin/users"
      className="hover:text-slate-300 transition-colors"
    >
      Manage Users
    </a>
  )}

  {/* Messages */}
  {role && permissions[role]?.includes("messages") && (
    <a
      href="/admin/messages"
      className="hover:text-slate-300 transition-colors"
    >
      Contact Messages
    </a>
  )}
</nav>

        <div className="mt-auto pt-6 border-t border-slate-700 space-y-1">

          <p className="text-xs text-slate-400 truncate">
            {email}
          </p>

          <p className="text-xs text-slate-500 truncate mb-3">
            {formatRole(role ?? undefined)}
          </p>

          <LogoutButton />

        </div>

      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        <main className="p-6">
          {children}
        </main>

      </div>

    </div>
  );
}