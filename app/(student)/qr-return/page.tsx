import { DashboardShell } from "@/components/dashboard-shell";
import { QrReturnClient } from "@/components/qr-return-client";

export default function QrReturnPage() {
  return (
    <DashboardShell title="QR Return">
      <QrReturnClient />
    </DashboardShell>
  );
}
