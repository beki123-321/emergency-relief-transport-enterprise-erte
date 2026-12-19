export function formatRole(role?: string) {
  switch (role) {
    case "SUPER_ADMIN":
      return "Super Admin";
    case "COMMUNICATION_ADMIN":
      return "Communication Admin";
    default:
      return "Unknown Role";
  }
}
