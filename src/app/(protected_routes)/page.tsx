import AdminHeader from "@/components/AdminHeader";
import AdminSideBar from "@/components/AdminSideBar";
import React from "react";

const DashBoard = () => {
  return (
    <div className="flex">
      <AdminSideBar />
      <AdminHeader
        title={`Welcome to the Admin Panel`}
        description={`Welcome and manage your poultry operations`}
      />
    </div>
  );
};

export default DashBoard;
