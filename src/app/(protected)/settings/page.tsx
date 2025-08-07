"use client";

import ProtectedTopLayout from "@/components/layouts/protected-top-layout";

function SettingsPage() {
  return (
    <ProtectedTopLayout
      title="Settings"
      subtitle="Manage all user settings on the platform."
    >
      <section className="w-full bg-transparent flex flex-col gap-6"></section>
    </ProtectedTopLayout>
  );
}
export default SettingsPage;
