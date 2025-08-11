import { AdminHeaderProps } from "@/types";
import Image from "next/image";
import React from "react";

const AdminHeader = ({ title, description }: AdminHeaderProps) => {
  return (
    <div className="bg-primary w-full border border-border md:h-[100px] lg:h-[88px] shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1 md:gap-2 pl-4 py-2 md:pl-8 md:py-4">
          <h1 className="text-base md:text-2xl font-bold text-secondary">
            {title}
          </h1>
          <span className="text-tertiary text-xs md:text-base">
            {description}
          </span>
        </div>
        <div className="flex items-center justify-center px-4 md:px-8 py-2 md:py-4 gap-4">
          <Image
            src="/img/user.jpg"
            alt="No Image"
            height={1000}
            width={1000}
            className="h-8 w-8 md:h-10 md:w-10 rounded-md object-cover"
          />
          <div className="flex flex-col">
            <span className="text-[10px] md:text-base text-secondary font-bold">
              Shishir Kisi
            </span>
            <span className="text-[10px] md:text-base text-tertiary">
              Farm Manager
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHeader;
