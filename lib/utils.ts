export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function safeNext(value: string | null) {
  if (!value) return "/dashboard";
  if (value.startsWith("/dashboard") || value === "/onboarding") return value;
  return "/dashboard";
}
