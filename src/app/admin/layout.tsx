import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./workspace.css";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="wil-admin-workspace">{children}</div>;
}
