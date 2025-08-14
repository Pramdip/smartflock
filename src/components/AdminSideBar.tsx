"use client";
import Image from "next/image";
import React, { useState } from "react";
import { GoGraph } from "react-icons/go";
import {
  MdGroups,
  MdMenu,
  MdOutlineInventory,
  MdSettings,
} from "react-icons/md";
import { PiThermometerBold } from "react-icons/pi";
import {
  FaCheck,
  FaDatabase,
  FaRegUser,
  FaWindowMaximize,
} from "react-icons/fa";
import { FaEgg, FaFileLines } from "react-icons/fa6";
import { FaFeather } from "react-icons/fa";
import { GiMechanicGarage } from "react-icons/gi";
import { BiTransfer } from "react-icons/bi";
import { GrClose, GrPowerCycle } from "react-icons/gr";
import { HiOutlineMegaphone } from "react-icons/hi2";
import Link from "next/link";
import { SideBarDataProps } from "@/types";
import { usePathname } from "next/navigation";

const AdminSideBar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const SidebarData: SideBarDataProps[] = [
    { icon: <GoGraph />, href: "/admin/dashboard", title: "Dashboard" },
    {
      icon:<FaFeather />,
      href:"/admin/flock-management",
      title:"Flock Management",
    },
    {
      icon: <MdGroups />,
      href: "/admin/user-configuration",
      title: "User Configuration",
    },
    {
      icon: <PiThermometerBold />,
      href: "/admin/incubator-configuration",
      title: "Incubator Configuration",
    },
    {
      icon: <GiMechanicGarage />,
      href: "/admin/machine-maintenance",
      title: "Machine Maintenance Log & Alerts",
    },
    {
      icon: <FaEgg />,
      href: "/admin/egg-placement-planning",
      title: "Egg Placement Planning",
    },
    {
      icon: <FaRegUser />,
      href: "/admin/client-management",
      title: "Client Management",
    },
    {
      icon: <HiOutlineMegaphone />,
      href: "/admin/chicks-marketing",
      title: "Chicks Marketing",
    },
    {
      icon: <FaEgg />,
      href: "/admin/egg-received-flow",
      title: "Egg Received Flow",
    },
    {
      icon: <MdOutlineInventory />,
      href: "/admin/egg-inventory",
      title: "Egg Inventory",
    },
    {
      icon: <GrPowerCycle />,
      href: "/admin/hatch-cycle",
      title: "Hatch Cycle",
    },
    {
      icon: <BiTransfer />,
      href: "/admin/hatch-transfer",
      title: "Hatch Transfer",
    },
    {
      icon: <FaWindowMaximize />,
      href: "/admin/hatch-window",
      title: "Hatch Window",
    },
    {
      icon: <FaFileLines />,
      href: "/admin/hatch-reports",
      title: "Hatch Reports",
    },
    {
      icon: <FaDatabase />,
      href: "/admin/incubator-records",
      title: "Incubator Records",
    },
    { icon: <FaCheck />, href: "/admin/tasks", title: "Tasks" },
    { icon: <MdSettings />, href: "/admin/settings", title: "Settings" },
  ];

  return (
    <div className="min-h-screen">
      <div className="flex md:hidden bg-primary border-border shadow-lg">
        <button
          onClick={() => {
            setIsOpen(true);
          }}
        >
          <MdMenu size={30} />
        </button>
      </div>
      <div
        className={`bg-primary absolute top-0 left-0 w-full md:w-[320px] h-full border-r border-border shadow-lg z-50
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:static md:block flex flex-col`}
      >
        {/* Header - fixed height */}
        <div className="flex justify-between p-4 md:p-6 border border-border flex-shrink-0">
          <div className="flex gap-3">
            <Image
              src="/img/logo.png"
              alt="No logo"
              height={1000}
              width={1000}
              className="h-10 w-10 mt-1"
            />
            <div>
              <h1 className="text-secondary text-2xl font-bold">Smart Flock</h1>
              <span className="text-tertiary text-sm">Poultry Admin</span>
            </div>
          </div>
          <button
            className="block md:hidden"
            onClick={() => {
              setIsOpen(false);
            }}
          >
            <GrClose size={20} />
          </button>
        </div>

        {/* Content - takes remaining height */}
        <div className="flex flex-col gap-5 md:gap-6 px-4 py-5 md:p-6 flex-1 overflow-y-auto">
          {SidebarData.map((sidebar, idx) => (
            <Link
              key={idx}
              href={sidebar.href}
              className={`flex text-base items-center gap-4 transition duration-200 ${
                pathname === sidebar.href ? "text-[#F59E0B]" : "text-[#5c5c5c]"
              }`}
            >
              <span>{sidebar.icon}</span>
              <span>{sidebar.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminSideBar;
