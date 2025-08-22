"use client";

import AdminHeader from "@/components/AdminHeader";
import React, { useEffect } from "react";
import Image from "next/image";
import CountUp from "react-countup";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";

const donutData = [
  { name: "Temperature", value: 75 },
  { name: "Humidity", value: 25 },
];
const COLORS = ["#A27A15", "#2C292C3D"];

const donutData1 = [
  { name: "Hatched", value: 75 },
  { name: "Non-Hatched", value: 25 },
];

const COLORS1 = ["#8979FF", "#2C292C3D"];

const donutData2 = [
  { name: "Setter", value: 60 },
  { name: "Non-Setter", value: 40 },
];

const COLORS2 = ["#1E98F1", "#2C292C3D"];

// Choose your colors

const Page = () => {
  type Dash = {
    img: string;
    half: string;
    total: string;
    info: string;
    activeone?: string;
    activetwo?: string;
    peractiveone?: string;
    peractivetwo?: string;
    peractivethree?: string;
    peractivefour?: string;
    type: "summary" | "active";
  };

  type table = {
    batch: string;
    egg: number;
  };

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const moduleColors: Record<string, string> = {
    color1: "text-[#D4A574] text-sm font-bold",
    color2: "text-[#D4A574] text-sm font-bold",
    color3: "text-[#D4A574] text-sm font-bold",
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
      total: "1247",
      info: "Total Eggs Incubated(Till Date)",
      type: "summary",
    },
    {
      img: "/img/sellable.png",
      half: "+8.3%",
      total: "18542",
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
      total: "410/N",
      info: "Current Inclubated Eggs",
      activeone: "",
      activetwo: "Another Label",
      peractiveone: "75%",
      peractivetwo: "40%",
      peractivethree: "",
      peractivefour: "5",
      type: "active",
    },
  ];

  type Chart = { time: string; tempCyan: number; tempGreen: number };
  const charts: Chart[] = [
    { time: "00:00", tempCyan: 62, tempGreen: 40 },
    { time: "04:00", tempCyan: 64, tempGreen: 38 },
    { time: "08:00", tempCyan: 67, tempGreen: 40 },
    { time: "12:00", tempCyan: 65, tempGreen: 37 },
    { time: "16:00", tempCyan: 63, tempGreen: 39 },
    { time: "20:00", tempCyan: 66, tempGreen: 38 },
    { time: "24:00", tempCyan: 64, tempGreen: 40 },
  ];

  return (
    <div className="w-full overflow-x-hidden font-bold " data-aos="fade-up">
      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 p-4 lg:p-7">
        {dashboard.map((data, index) => (
          <div
            key={index}
            className="p-6 rounded-3xl bg-white w-full shadow-lg"
          >
            {data.type === "summary" ? (
              <>
                <div className="flex justify-between items-center pt-4">
                  <img src={data.img} alt="" className="w-12 h-12 mb-5" />
                  <span
                    className={`font-bold text-sm ${
                      data.half == "95%"
                        ? "text-[#D4A574]"
                        : data.half == "+12.8%"
                        ? "text-[#06B6D4]"
                        : data.half == "+8.3%"
                        ? "text-[#CA8A04]"
                        : ""
                    } `}
                  >
                    <p className="text-lg font-bold">
                      {data.half && data.half.startsWith("+") ? "+" : ""}
                      <CountUp
                        end={parseFloat(data.half.replace("+", ""))} // Remove '+' for animation
                        duration={2.5}
                        decimals={1} // keep one decimal place, adjust as needed
                      />
                      {typeof data.half === "string" && /%/.test(data.half)
                        ? "%"
                        : ""}
                    </p>
                  </span>
                </div>
                <p className="text-lg">
                  <CountUp
                    end={parseFloat(data.total)} // animate only the numeric part
                    duration={2.5}
                    className="font-bold"
                    style={{fontWeight:"bold"}}
                  />
                  {typeof data.total === "string" && /%/.test(data.total)
                    ? "%"
                    : ""}
                </p>

                <p className="text-gray-500 text-xs">{data.info}</p>
              </>
            ) : (
              <>
                {index === 4 ? (
                  <div className="flex flex-col items-center text-center">
                    <p className="text-xs pt-2">{data.activeone}</p>
                    <div className="w-20 h-20">
                      {" "}
                      {/* Increase size */}
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={donutData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={19} // Adjust for small chart
                            outerRadius={25} // Adjust for small chart
                            label={false} // Hide labels for tiny donut
                          >
                            {donutData.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="text-lg font-semibold">{data.total}</p>
                    <h3 className="text-gray-500 text-xs">{data.info}</h3>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    {/* Donuts Row */}
                    <div className="flex flex-row items-center justify-center gap-6 text-center">
                      {/* Donut 1 */}
                      <div className="flex flex-col items-center">
                        <p className="text-xs mb-1">{data.activeone}</p>
                        <div className="w-13 h-13 relative">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={donutData1}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={19}
                                outerRadius={25}
                                paddingAngle={5}
                                label={false}
                              >
                                {donutData1.map((entry, index) => (
                                  <Cell
                                    key={`cell1-${index}`}
                                    fill={COLORS1[index % COLORS1.length]}
                                  />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">
                            {donutData1[0].value}%
                          </div>
                        </div>
                      </div>

                      {/* Donut 2 */}
                      <div className="flex flex-col items-center">
                        <p className="text-xs mb-1">Setter</p>
                        <div className="w-13 h-13 relative">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={donutData2}
                                dataKey="value"
                                nameKey="name"
                                innerRadius={19}
                                outerRadius={25}
                                paddingAngle={5}
                                label={false}
                              >
                                {donutData2.map((entry, index) => (
                                  <Cell
                                    key={`cell2-${index}`}
                                    fill={COLORS2[index % COLORS2.length]}
                                  />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">
                            {donutData2[0].value}%
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Total / Info Below */}
                    <div className="mt-2 text-left">
                      <p className="text-lg font-semibold">{data.total}</p>
                      <h3 className="text-gray-500 text-xs">{data.info}</h3>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* Chart + Right Column */}
      <div className="grid grid-cols-1 lg:grid-cols-[80fr_20fr] gap-6 px-4">
        {/* Chart */}
        <div className="w-full shadow-xl rounded-2xl p-6 h-[430px]">
          <div className="flex flex-col md:flex-row justify-between mb-4">
            <h1 className="font-bold">Analytics Overview</h1>
            <div className="flex flex-row gap-3 flex-wrap">
              <select className="bg-cyan-500 text-sm text-white p-2 rounded-md">
                <option value="">Incubator A</option>
              </select>
              <select className="bg-green-500 text-sm text-white p-2 rounded-md">
                <option value="">Daily</option>
              </select>
              <p className="text-gray-500">Weekly</p>
              <p className="text-gray-500">Monthly</p>
            </div>
          </div>

          <ResponsiveContainer width="95%" height="90%">
            <LineChart
              data={charts}
              margin={{ top: 20, right: 30, left: 30, bottom: 30 }}
            >
              {/* Keep grid dashed */}
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

              {/* X-axis */}
              <XAxis
                dataKey="time"
                label={{ value: "Time", position: "insideBottom", offset: -20 }}
                tickMargin={10}
              />

              {/* Y-axis */}
              <YAxis
                scale="linear"
                domain={[30, 70]}
                ticks={[30, 40, 50, 60, 70]}
                tickFormatter={(value) => value}
                allowDecimals={false}
                label={{
                  value: "Temperature Humidity (°F)",
                  angle: -90,
                  position: "insideCenter",
                  dx: -30, // pushes the label away from the axis horizontally
                }}
                tickMargin={10}
              />

              <Tooltip />
              <Legend verticalAlign="top" height={36} />

              {/* Green line */}
              <Line
                type="monotone"
                dataKey="tempGreen"
                stroke="green"
                strokeWidth={2}
                dot={{ r: 4, fill: "green" }}
                name="Temperature"
              />

              {/* Cyan line */}
              <Line
                type="monotone"
                dataKey="tempCyan"
                stroke="#06b6d4"
                strokeWidth={2}
                dot={{ r: 4, fill: "#06b6d4" }}
                name="Humidity"
              />

              {/* Solid black horizontal reference lines */}
              <ReferenceLine
                y={40}
                stroke="gray"
                strokeWidth={2}
                strokeDasharray="0"
              />
              <ReferenceLine
                y={65}
                stroke="gray"
                strokeWidth={2}
                strokeDasharray="0"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Right Column: Legend + Egg Counts */}
        <div className="w-full shadow-xl rounded-2xl p-5 space-y-4">
          {/* Legend restored */}
          <div className="flex flex-wrap gap-4">
            <label className="gap-2 text-sm flex items-center">
              <span className="w-4 h-4 bg-blue-400 inline-block rounded" />{" "}
              Humidity
            </label>
            <label className="gap-2 text-sm flex items-center">
              <span className="w-4 h-4 bg-green-400 inline-block rounded" />{" "}
              Temperature
            </label>
            <label className="gap-2 text-sm flex items-center">
              <span className="w-4 h-4 bg-gray-400 inline-block rounded" />{" "}
              Standard
            </label>
          </div>

          {/* Egg Counts table */}
          <div className="overflow-x-auto">
            <table className="text-sm w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-xs px-3 py-2 text-center">Batch No.</th>
                  <th className="text-xs px-3 py-2 text-center">Eggs Count</th>
                </tr>
              </thead>
              <tbody>
                {tables.map((data, idx) => (
                  <tr key={idx}>
                    <td className="text-center px-3 py-2">{data.batch}</td>
                    <td className="text-center px-3 py-2">{data.egg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Logs + Heat Treatment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 p-4 lg:p-8 gap-6">
        <div className="w-full shadow-xl rounded-2xl p-4 overflow-x-auto">
          <h1 className="font-bold mb-3">Recent Egg Received Logs</h1>
          <table className="min-w-full text-sm">
            <thead>
              <tr>
                <th className="px-4 py-2 text-xs text-center">Date</th>
                <th className="px-4 py-2 text-xs text-center">Source</th>
                <th className="px-4 py-2 text-xs text-center">Batch No.</th>
                <th className="px-4 py-2 text-xs text-center">Eggs</th>
              </tr>
            </thead>
            <tbody>
              {recents.map((data, idx) => (
                <tr key={idx}>
                  <td className="px-4 py-2 text-center">{data.Recieved}</td>
                  <td className="px-4 py-2 text-center">{data.Source}</td>
                  <td className="px-4 py-2 text-center">{data.Batch}</td>
                  <td className="px-4 py-2 text-center">{data.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="w-full shadow-xl rounded-2xl p-5">
          <h1 className="font-bold pb-3">Heat Treatment</h1>
          <div className="flex justify-between">
            <p className="text-gray-500 text-xs">
              Heat Treatment-Incubator A, Flok 01
            </p>
            <p className="font-bold">5 days left</p>
          </div>
          <ResponsiveContainer width="100%" height={17} className=" rounded-full">
            <BarChart
              layout="vertical"
              data={[{ name: "Progress", value75: 75, value25: 25 }]}
              margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
            >
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis type="category" dataKey="name" hide />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar dataKey="value75" stackId="a" fill="#06B6D4" radius={[10, 0, 0, 10]} />
              <Bar dataKey="value25" stackId="a" fill="#E5E7EB" radius={[0, 10, 10, 0]} />
            </BarChart>
          </ResponsiveContainer>

          <div className="flex justify-between mb-3">
            <p className="text-gray-500 text-xs">Progress: 75%</p>
            <p className="text-green-400 font-bold">On Track</p>
          </div>
          <h1 className="font-bold mb-2">Ongoing Hatch Cycles</h1>
          <p className="text-gray-500 text-xs mb-2">Batch #75</p>
          <div className="flex justify-between flex-wrap gap-2 text-xs text-gray-500">
            <p>Total Eggs: 300</p>
            <p>Projected Chicks: 280</p>
            <p>Day: 13</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
