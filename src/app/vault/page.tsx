import type { Metadata } from "next";
import { VaultDashboard } from "@/components/VaultDashboard";
import { isOwnerAuthenticated } from "@/lib/owner-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Vault — Private Analytics",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function VaultPage() {
  const authenticated = await isOwnerAuthenticated();
  return <VaultDashboard initialAuthenticated={authenticated} />;
}
