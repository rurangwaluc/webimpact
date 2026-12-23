import type { Metadata } from "next";
import type { ReactNode } from "react";
import PremiumWorkspace from "@/components/admin/premium-workspace";
import { getContentAccess } from "@/lib/cms/content-access";
import "./workspace.css";
import "./premium-workspace.css";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const access = await getContentAccess();

  // Existing authentication and route-specific permission checks remain
  // enforced by the original pages and server actions.
  if (!access) {
    return <>{children}</>;
  }

  return (
    <PremiumWorkspace email={access.email} role={access.role}>
      {children}
    </PremiumWorkspace>
  );
}
