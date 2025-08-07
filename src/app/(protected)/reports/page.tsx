"use client";

import ProtectedTopLayout from "@/components/layouts/protected-top-layout";

function ReportPage() {
  return (
    <ProtectedTopLayout
      title="Reports"
      subtitle="Manage all reports on the platform."
    >
      <section className="w-full bg-transparent flex flex-col gap-6"></section>
    </ProtectedTopLayout>
  );
}
export default ReportPage;
