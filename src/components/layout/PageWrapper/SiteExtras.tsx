"use client";

import { usePathname } from "next/navigation";

/** Chat and other floating extras, hidden on the PDF preview pages. */
export function SiteExtras({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/pdf-preview")) return null;
  return <>{children}</>;
}
