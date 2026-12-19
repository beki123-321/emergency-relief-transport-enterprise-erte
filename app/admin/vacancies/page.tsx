import { getUser } from "@/lib/getUser";
import { requireRole } from "@/lib/guard";
import VacanciesClient from "./VacanciesClient";

export default async function VacanciesAdminPage() {
  const user = await getUser();
  requireRole(user, "vacancies");

  return <VacanciesClient />;
}
