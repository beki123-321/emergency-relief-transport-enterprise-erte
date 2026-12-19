export const permissions = {
  SUPER_ADMIN: [
    "dashboard",
    "users",
    "news",
    "publications",
    "vacancies",
    "tenders",
    "hero",
    "certificates",
    "premium-clients",
    "messages",
  ],

  COMMUNICATION_ADMIN: [
    "dashboard",
    "news",
    "certificates",
    "publications",
  ],
};

export function canAccess(
  role: string,
  page: string
): boolean {
  const allowed =
    permissions[role as keyof typeof permissions];

  return allowed?.includes(page) ?? false;
}

export function canManageNews(role: string): boolean {
  return (
    role === "SUPER_ADMIN" ||
    role === "COMMUNICATION_ADMIN"
  );
}

export function canManageCertificates(role: string): boolean {
  return (
    role === "SUPER_ADMIN" ||
    role === "COMMUNICATION_ADMIN"
  );
}

export function canManagePublications(role: string) {
  return permissions[role as keyof typeof permissions]?.includes("publications");
}

export function canManageVacancies(role: string): boolean {
  return role === "SUPER_ADMIN";
}

export function canManageTenders(role: string): boolean {
  return role === "SUPER_ADMIN";
}

export function canManageUsers(role: string): boolean {
  return role === "SUPER_ADMIN";
}

export function canManageHero(role: string): boolean {
  return role === "SUPER_ADMIN";
}

// export function canManageSisterCompanies(
//   role: string
// ): boolean {
//   return role === "SUPER_ADMIN";
// }

// export function canManagePremiumClients(
//   role: string
// ): boolean {
//   return role === "SUPER_ADMIN";
// }

export function canManagePremiumClients(
  role: string
): boolean {
  return role === "SUPER_ADMIN";
}

export function canManageMessages(
  role: string
): boolean {
  return role === "SUPER_ADMIN";
}

