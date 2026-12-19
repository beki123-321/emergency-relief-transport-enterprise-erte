import { getUser } from "@/lib/getUser";
import { requireRole } from "@/lib/guard";

import HeroContentForm from "./HeroContentForm";
import HeroImagesManager from "./HeroImagesManager";

export default async function HeroAdminPage() {
  const user = await getUser();

  requireRole(user, "hero");

  return (
    <div className="space-y-10">
      <HeroContentForm />
      <HeroImagesManager />
    </div>
  );
}