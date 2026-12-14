import type { Metadata } from "next";
import {
  isAdminConfigured,
  isAdminKeyRequired,
  isProductionEnvironment,
} from "@/lib/auth/admin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Operations Console | EVInstallConnect",
  description:
    "Manage UK EV charger quote requests, business registration applications, ownership claims, and verification records.",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const notConfigured = isProductionEnvironment() && !isAdminConfigured();
  return (
    <AdminDashboard
      keyRequired={isAdminKeyRequired()}
      notConfigured={notConfigured}
    />
  );
}
