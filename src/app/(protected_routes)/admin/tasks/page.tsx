"use client";

import React, { useEffect } from "react";
import { FaTasks, FaClock, FaCalendar } from "react-icons/fa";
import { BiLoaderCircle } from "react-icons/bi";
import { TiTick } from "react-icons/ti";
import { IoIosSearch } from "react-icons/io";
import { useState } from "react";
import { DiVim } from "react-icons/di";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaCalendarAlt } from "react-icons/fa";

type TaskType = {
  task: string;
  totaltask: number;
  icon: React.ElementType;
  color: string;
  bg: string;
};

type DropdownType = {
  option: string;
  value?: string;
};

const dropdowns: DropdownType[] = [
  { option: "All Status" },
  { option: "All Priority" },
  { option: "All Modules" },
];

const priorities: { value: string; label: string }[] = [
  { value: "low", label: "low" },
  { value: "medium", label: "medium" },
  { value: "high", label: "hight" },
];

const tasks: TaskType[] = [
  {
    task: "Total Task",
    totaltask: 0,
    icon: FaTasks,
    color: "blue",
    bg: "#dbeafe",
  },
  {
    task: "Pending",
    totaltask: 0,
    icon: FaClock,
    color: "orange",
    bg: "#ffedd5",
  },
  {
    task: "In Progress",
    totaltask: 0,
    icon: BiLoaderCircle,
    color: "blue",
    bg: "#dbeafe",
  },
  {
    task: "Completed",
    totaltask: 0,
    icon: TiTick,
    color: "green",
    bg: "#dcfce7",
  },
];

type cards = {
  task: string;
  description: string;
  module: string;
  email?: string;
  date: string;
  priority: string;
  status?: string;
};

const TasksPage = () => {
  const [form, setform] = useState(false);
  const [cardlist, setcardlist] = useState<cards[]>([]);
  const [carded, setcarded] = useState<cards>({
    task: "",
    description: "",
    module: "",
    date: "",
    priority: "",
  });

  const savecard = () => {
    setcardlist([...cardlist, carded]);
    setcarded({
      task: "",
      description: "",
      module: "",
      date: "",
      priority: "",
    });
    setform(false);
  };

  const handlechange = () => {
    setform(true);
  };

  const cancelchange = () => {
    setform(false);
  };

  const moduleColors: Record<string, string> = {
    "Egg Inventory":
      "bg-green-200 text-green-800 text-sm font-bold rounded-full text-center px-2 py-2",
    "Hatch Cycle":
      "bg-blue-200 text-blue-800 text-sm font-bold rounded-full text-center px-2 py-2",
    Reports:
      "bg-yellow-200 text-yellow-800 text-sm font-bold rounded-full text-center px-2 py-2",
    "System Quality":
      "bg-gray-200 text-gray-800 text-sm font-bold rounded-full text-center px-2 py-2",
    Training:
      "bg-purple-200 text-purple-800 text-sm font-bold rounded-full text-center px-2 py-2",
    Quality:
      "bg-red-200 text-red-800 text-sm font-bold rounded-full text-center px-2 py-2",
  };

  // Add this inside TasksPage
  const deleteCard = (index: number) => {
    setcardlist(cardlist.filter((_, i) => i !== index));
  };

  useEffect(() => {
        AOS.init({ duration: 1000 });
      }, []);

  return (
    <>
      <div className="p-2 md:p-4" data-aos="fade-up">
        {/* Top stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-10">
          {tasks.map((data, index) => (
            <div
              key={index}
              className="border-2 border-gray-200 p-2 h-30 w-full rounded-md flex justify-between items-center md:justify-around pt-3 md:pt-5"
            >
              <div>
                <p className="text-sm font-bold text-gray-500">{data.task}</p>
                <h1
                  className="font-semibold text-xl md:text-2xl"
                  style={{ color: data.color }}
                >
                  {cardlist.length}
                </h1>
              </div>
              <div
                className="p-2 w-10 h-10 rounded-md flex items-center justify-center"
                style={{ background: data.bg }}
              >
                <data.icon
                  className="text-lg md:text-xl"
                  style={{ color: data.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Dropdowns + Search + Button */}
        <div className="flex flex-col md:flex-row justify-between gap-3 mt-4 w-full">
          {/* Dropdowns */}
          <div className="flex flex-wrap gap-2">
            {dropdowns.map((data, index) => (
              <select
                key={index}
                className="border-2 border-gray-200 w-32 h-9 p-1 rounded-md font-bold text-sm"
              >
                <option value="">{data.option}</option>
                {data.option === "All Priority" &&
                  priorities.map((p, i) => (
                    <option key={i} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                  {
                    data.option === "All Modules" &&
                    Object.keys(moduleColors).map((data, i)=>(
                      <option key={i}>{data}</option>
                    ))
                  }
              </select>
            ))}
          </div>

          {/* Search + Button */}
          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto mt-2 md:mt-0">
            {/* Search */}
            <div className="flex flex-row w-full sm:w-72 h-10 border-2 border-gray-200 rounded-md overflow-hidden">
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 h-10 px-2 text-sm font-bold"
              />
              <div className="bg-amber-500 flex items-center justify-center w-12">
                <IoIosSearch className="text-xl text-white" />
              </div>
            </div>

            {/* Button */}
            <button
              className="bg-amber-500 w-full sm:w-60 h-10 rounded-md text-black text-sm font-bold cursor-pointer"
              onClick={handlechange}
            >
              + Create New Task
            </button>
          </div>
        </div>
      </div>

      {form && (
        //div
        ///overlay
        ///form
        <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
          {/* <div className="w-full shadow-2xl rounded-md border-2 border-gray-200 pl-90 p-7 pr-90"> */}
          <div className="fixed w-auto p-10 h-140 shadow-2xl rounded-md border-2 border-gray-200 bg-white text-sm font-bold">
            <div className="flex flex-col gap-1 pb-3 ">
              <p>Task Title</p>
              <input
                type="text"
                className="border-2 border-gray-200 w-full h-10 p-2 rounded-md"
                placeholder="Enter task title..."
                value={carded.task}
                onChange={(e) => setcarded({ ...carded, task: e.target.value })}
              />
              <p className="text-gray-500">0/100</p>
            </div>
            <div className="flex flex-col gap-1 pb-3">
              <p>Description</p>
              <input
                type="text"
                className="border-2 border-gray-200 w-full h-20 p-2 rounded-md"
                placeholder="Enter task description...(Optional) "
                value={carded.description}
                onChange={(e) =>
                  setcarded({ ...carded, description: e.target.value })
                }
              />
            </div>
            <div className="flex justify-between pb-3 gap-5">
              <div>
                <p>Assign Module</p>
                <select
                  name=""
                  id=""
                  className="border-2 border-gray-200 w-68 h-10 p-2 rounded-md"
                  value={carded.module}
                  onChange={(e) =>
                    setcarded({ ...carded, module: e.target.value })
                  }
                >
                  <option value="">Select Module</option>
                  <option value="Egg Inventory">Egg Inventory</option>
                  <option value="Hatch Cycle">Hatch Cycle</option>
                  <option value="System">System</option>
                  <option value="Reports">Reports</option>
                  <option value="Training">Training</option>
                  <option value="System Quality">System Quality</option>
                </select>
              </div>
              <div>
                <p>Assign Email</p>
                <select
                  name=""
                  id=""
                  className="border-2 border-gray-200 w-68 h-10 p-2 rounded-md"
                >
                  <option value="">Select an email</option>
                </select>
              </div>
            </div>
            <div className="flex justify-between pb-3 gap-5">
              <div>
                <p className="font-bold">Due Date</p>
                <input
                  type="date"
                  id="date"
                  name="date"
                  className="border-2 border-gray-300 rounded-md p-2 w-68"
                  value={carded.date}
                  onChange={(e) =>
                    setcarded({ ...carded, date: e.target.value })
                  }
                />
              </div>
              <div>
                <p>Priority</p>
                <div className="flex flex-row gap-1">
                  <div className="flex justify-around w-22 h-10 border-2 border-gray-200 rounded-md cursor-pointer hover:bg-green-200 hover:border-2 hover:border-green-500 ">
                    <input
                      type="radio"
                      className="accent-green-600 cursor-pointer"
                      name="priority"
                      value="Low"
                      checked={carded.priority === "Low"}
                      onChange={(e) =>
                        setcarded({ ...carded, priority: e.target.value })
                      }
                    />
                    <p className="pt-1.5">Low</p>
                  </div>
                  <div className="flex justify-around w-22 h-10 border-2 border-gray-200 rounded-md cursor-pointer  hover:bg-orange-200 hover:border-2 hover:border-orange-500 ">
                    <input
                      type="radio"
                      className="accent-orange-600 cursor-pointer"
                      name="priority"
                      value="Medium"
                      checked={carded.priority === "Medium"}
                      onChange={(e) =>
                        setcarded({ ...carded, priority: e.target.value })
                      }
                    />
                    <p className="pt-1.5">Medium</p>
                  </div>
                  <div className="flex justify-around w-22 h-10 border-2 border-gray-200 rounded-md cursor-pointer  hover:bg-red-200 hover:border-2 hover:border-red-500 ">
                    <input
                      type="radio"
                      className="accent-red-600 cursor-pointer"
                      name="priority"
                      value="High"
                      checked={carded.priority === "High"}
                      onChange={(e) =>
                        setcarded({ ...carded, priority: e.target.value })
                      }
                    />
                    <p className="pt-1.5">High</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p>Status</p>
              <select
                name=""
                id=""
                className="border-2 border-gray-200 w-68 h-10 p-2 rounded-md"
              >
                <option value="">Select Status</option>
              </select>
            </div>
            <div className="flex justify-end pt-10 gap-4">
              <button
                className="w-24 h-10 p-1 bg-white border-2 border-gray-200 rounded-md cursor-pointer"
                onClick={cancelchange}
              >
                Cancel
              </button>
              <button
                className="w-24 h-10 p-1 bg-amber-500 rounded-md cursor-pointer"
                onClick={savecard}
              >
                Save Entry
              </button>
            </div>
          </div>
          {/* </div> */}
        </div>
      )}
      {cardlist.length > 0 && (
        <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-5">
          {cardlist.map((data, index) => (
            <>
              <div
                className="w-full h-55 rounded-md border-2 border-gray-200 p-6"
                key={index}
              >
                <div className=" flex justify-between">
                  <div className="flex items-center gap-2 pb-5">
                    <input type="checkbox" className="w-5 h-5" />
                    <div
                      className="rounded-full h-3 w-3"
                      style={{
                        backgroundColor:
                          data.priority === "Low"
                            ? "green"
                            : data.priority === "Medium"
                            ? "orange"
                            : data.priority === "High"
                            ? "red"
                            : "black",
                      }}
                    ></div>
                  </div>
                  <div className="flex gap-1">
                    <FaEdit className="cursor-pointer w-5 h-5" />
                    <MdDelete
                      className="cursor-pointer w-5 h-5 "
                      onClick={() => deleteCard(index)}
                    />
                  </div>
                </div>
                <h1 className="text-xl font-normal pb-3">{data.task}</h1>
                <p className="text-sm text-gray-500 font-bold pb-7">
                  {data.description}
                </p>
                <div className="flex justify-between">
                  <p
                    className={`text-sm font-bold ${moduleColors[data.module]}`}
                  >
                    {data.module}
                  </p>
                  <div>
                    <div className=" flex justify-end">
                      <FaCalendar className="cursor-pointer" />{" "}
                    </div>
                    <p className="text-sm text-gray-500">{data.date}</p>
                  </div>
                </div>
              </div>
            </>
          ))}
        </div>
      )}

      {cardlist.length == 0 && (
        <div className="flex justify-center items-center h-screen">
          <p className="font-bold">No data available</p>
        </div>
      )}
    </>
  );
};

export default TasksPage;
