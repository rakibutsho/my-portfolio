import type { Metadata } from "next";
import AdminStudio from "@/components/AdminStudio";

export const metadata: Metadata = {
  title: "Portfolio Studio | Admin",
  description: "Git-backed visual content editor for Md. Rakibul Islam's portfolio.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminStudio />;
}
