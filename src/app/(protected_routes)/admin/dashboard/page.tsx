"use client";

import AdminHeader from "@/components/AdminHeader";
import React from "react";
import Image from "next/image";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const Page = () => {
  type Dash = {
    img: string;
    half: string;
    total: string;
    info: string;
    activeone?: string; // optional
    activetwo?: string;
    peractiveone?: string;
    peractivetwo?: string;
    peractivethree?: string;
    peractivefour?: string;
    type: "summary" | "active"; // NEW
  };
  type table = {
    batch: string;
    egg: number;
  };
  const tables: table[] = [
    { batch: "Batch 16", egg: 550 },
    { batch: "Batch 17", egg: 700 },
    { batch: "Batch 18", egg: 600 },
    { batch: "Batch 19", egg: 890 },
    { batch: "Batch 20", egg: 580 },
    { batch: "Total Eggs", egg: 3500 },
  ];
  type recent = {
    Recieved: string;
    Source: string;
    Batch: string;
    count: string;
  };
  const recents: recent[] = [
    {
      Recieved: "Dec 28, 2024",
      Source: "Farm A",
      Batch: "Batch 16",
      count: "550",
    },
    {
      Recieved: "Dec 27, 2024",
      Source: "Farm B",
      Batch: "Batch 17",
      count: "600",
    },
    {
      Recieved: "Dec 26, 2024",
      Source: "Farm C",
      Batch: "Batch 18",
      count: "700",
    },
  ];

  const dashboard: Dash[] = [
    {
      img: "/img/Hatch.png",
      half: "95%",
      total: "89.2%",
      info: "Hatch of Fertile(%)",
      type: "summary",
    },
    {
      img: "/img/egg.png",
      half: "+12.8%",
      total: "1,247",
      info: "Total Eggs Incubated(Till Date)",
      type: "summary",
    },
    {
      img: "/img/sellable.png",
      half: "+8.3%",
      total: "18,542",
      info: "Total Sellable Chicks Produced(Till date)",
      type: "summary",
    },
    {
      img: "",
      half: "",
      total: "24",
      info: "Active Incubators",
      activeone: "Hatcher",
      activetwo: "Setter",
      peractiveone: "76%",
      peractivetwo: "60%",
      peractivethree: "12",
      peractivefour: "10",
      type: "active",
    },
    {
      img: "",
      half: "",
      total: "12",
      info: "Current Inclubated Eggs",
      activeone: "Some Label",
      activetwo: "Another Label",
      peractiveone: "75%",
      peractivetwo: "40%",
      peractivethree: "",
      peractivefour: "5",
      type: "active",
    },
  ];
  type chart = {
    time: string;
    temperature: string;
  };
  const charts: chart[] = [
    {
      time:"00:00",
      temperature:"30"
    },
    {
      time:"04:00",
      temperature:"40"
    },
    {
      time:"08:00",
      temperature:"50"
    },
    { 
      time:"12:00",
      temperature:"60"

    },
    {
      time:"16:00",
      temperature:"70"
    }


  ];
    const formattedData = charts.map((item) => ({
    ...item,
    temperature: Number(item.temperature),
  }));

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 p-7 items-stretch ">
        {dashboard.map((data, index) => (
          <div
            key={index}
            className="p-6 border-amber-50 rounded-3xl bg-white grid grid-col-5 items-left w-full shadow-2xl h-full"
          >
            {data.type === "summary" ? (
              <>
                <div className="flex justify-between items-center">
                  <img src={data.img} alt="" className="w-12 h-12 mb-5" />
                  <span className="text-green-500 font-bold text-right text-xs">
                    {data.half}
                  </span>
                </div>

                <p className="text-lg">{data.total}</p>
                <p className="text-gray-500 text-xs">{data.info}</p>
              </>
            ) : (
              <>
                {index === 4 ? (
                  // For the fifth card, show only one smaller circle
                  <div className="flex flex-col items-center text-center">
                    <p className="text-xs mb-1">{data.activeone}</p>
                    <div className="border-4 border-amber-950 w-12 h-12 rounded-full flex items-center justify-center text-center mb-2 text-xs">
                      <p>
                        {data.peractiveone} <br />
                        {data.peractivethree}
                      </p>
                    </div>
                    <p className="text-lg font-semibold">{data.total}</p>
                    <h3 className="text-gray-500 text-xs">{data.info}</h3>
                  </div>
                ) : (
                  // For other active cards, show two smaller circles
                  <div className="grid grid-cols-2 w-full">
                    {/* Left side */}
                    <div className="flex flex-col items-center text-center">
                      <p className="text-xs mb-1">{data.activeone}</p>
                      <div className="border-4 border-purple-400 w-12 h-12 rounded-full flex items-center justify-center text-center mb-2 text-xs">
                        <p>
                          {data.peractiveone} <br />
                          {data.peractivethree}
                        </p>
                      </div>
                      <p className="text-lg font-semibold">{data.total}</p>
                      <h3 className="text-gray-500 text-xs">{data.info}</h3>
                    </div>

                    {/* Right side */}
                    <div className="flex flex-col items-center text-center">
                      <p className="text-xs mb-1">{data.activetwo}</p>
                      <div className="border-4 border-blue-400 w-12 h-12 rounded-full flex items-center justify-center text-center text-xs">
                        <p>
                          {data.peractivetwo}
                          <br />
                          {data.peractivefour}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[80fr_20fr] gap-9">
        < div className=" w-full h-110 ml-5 shadow-2xl rounded-2xl">
          
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#06b6d4`"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    


        </div>

        <div className="w-full">
          <label className="gap-2 text-sm flex items-center mb-1">
            <span className="w-10 h-10 bg-blue-400 inline-block"></span>{" "}
            Humidity
          </label>
          <label className="gap-2 text-sm flex items-center mb-1">
            <span className="w-10 h-10 bg-green-400 inline-block"></span>{" "}
            Temperature
          </label>
          <label className="gap-2 text-sm flex items-center mb-4">
            <span className="w-10 h-10 bg-gray-400 inline-block"></span>{" "}
            Standard
          </label>
          <div className="pt-5 w-50 h-75 border-1 border-amber-50 shadow-2xl rounded-2xl items-center">
            <label className="flex items-center gap-2 text-sm mb-2 px-3">
              <Image
                src={"/img/totaleggs.png"}
                alt={"totaleggs"}
                width={20}
                height={20}
                className="inline-block"
              />
              <span>Total Egg Counts</span>
            </label>
            <table className="text-sm w-full ">
              <thead>
                <tr>
                  <th className="text-xs px-3 py-2 text-center  ">Batch No.</th>
                  <th className="text-xs px-3 py-2 text-center">Eggs Count</th>
                </tr>
              </thead>
              <tbody>
                {tables.map((data, index) => (
                  <tr key={index} className=" ">
                    <td className="text-center px-3 py-2 align-middle">
                      {data.batch}
                    </td>
                    <td className="text-center px-3 py-2 align-middle">
                      {data.egg}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[50fr_50fr] p-10 gap-10">
        <div className="h-60 shadow-2xl rounded-2xl items-center p-10">
          <h1 className="font-bold">Recent Egg Recieved Logs</h1>
          <table>
            <tr>
              <th className="text-xs px-6 py-4 text-center">Recieved Date</th>
              <th className="text-xs px-6 py-4 text-center">Source</th>
              <th className="text-xs px-6 py-4 text-center">Batch No.</th>
              <th className="text-xs px-6 py-4   text-center">Eggs Counts</th>
            </tr>
            {recents.map((data) => (
              <tr>
                <td className="text-center px-3 py-2 align-middle text-gray-500 text-xs">
                  {data.Recieved}
                </td>
                <td className="text-center px-3 py-2 align-middle text-gray-500 text-xs">
                  {data.Batch}
                </td>
                <td className="text-center px-3 py-2 align-middle text-gray-500 text-xs">
                  {data.Source}
                </td>
                <td className="text-center px-3 py-2 align-middle text-gray-500 text-xs">
                  {data.count}
                </td>
              </tr>
            ))}
          </table>
        </div>
        <div className=" h-60 shadow-2xl rounded-2xl p-5">
          <h1 className="font-bold pb-5">Heat Treatment</h1>
          <div className="flex justify-between">
            <p className="text-gray-500 text-xs">
              Heat Treatment-Incubator A,Flok 01
            </p>
            <p className="font-bold"> 5 days left</p>
          </div>
          <p className="border-cyan-300 border-3 rounded-full mb-2"></p>
          <div className="flex justify-between">
            <p className="text-gray-500 text-xs mb-4">Progress: 75%</p>
            <p className="text-green-400 font-bold">On Track</p>
          </div>
          <h1 className="font-bold pb-2">Ongoing Hatch Cycles</h1>
          <p className="text-gray-500 text-xs">Barch #75</p>
          <div className="flex justify-between">
            <label>
              <Image
                src={"/img/LOGOEGG.png"}
                alt={"logoeggs"}
                width={17}
                height={17}
                className="inline-block"
              />{" "}
              <p className="text-gray-500 text-xs mb-2">Total Eggs:300</p>
            </label>
            <label>
              <Image
                src={"/img/chicken.png"}
                alt={"logoeggs"}
                width={17}
                height={17}
                className="inline-block"
              />{" "}
              <p className="text-gray-500 text-xs mb-2">Projected Chicks:280</p>
            </label>
            <label>
              <Image
                src={"/img/calendar.png"}
                alt={"logoeggs"}
                width={17}
                height={17}
                className="inline-block"
              />{" "}
              <p className="text-gray-500 text-xs mb-2">Day:13</p>
            </label>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
