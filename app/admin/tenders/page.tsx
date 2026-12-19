import { getUser } from "@/lib/getUser";
import { requireRole } from "@/lib/guard";
import TendersClient from "./TendersClient";

export default async function TendersAdminPage() {
  const user = await getUser();
  requireRole(user, "tenders");

  return <TendersClient />;
}
