import { redirect } from "next/navigation";
import { canAccess } from "./permissions";

export function requireRole(user: any, page: string) {
  if (!user) {
    redirect("/login");
  }

  if (!canAccess(user.role, page)) {
    redirect("/admin");
  }
}
