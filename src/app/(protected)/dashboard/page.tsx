"use client";

import ProtectedTopLayout from "@/components/layouts/protected-top-layout";

function UserDashboard() {
  return (
    <ProtectedTopLayout title="Welcome John Doe," subtitle="Overview">
      <section className="w-full bg-transparent flex flex-col gap-6"></section>
    </ProtectedTopLayout>
  );
}
export default UserDashboard;
