"use client";
import AdminHeader from "@/components/AdminHeader";
import AdminSideBar from "@/components/AdminSideBar";
import { pageInfo } from "@/constants";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const currentPage = pageInfo[pathname] || {
    title: "Admin",
    description: "Manage your poultry operations",
  };
  return (
    <>
      <div className="flex">
        <AdminSideBar />
        <main className="w-full">
          <AdminHeader
            title={currentPage.title}
            description={currentPage.description}
          />
          {children}
        </main>
      </div>
    </>
  );
}
