"use client";

import React from "react";
import { FaTasks, FaClock, FaCalendar } from "react-icons/fa";
import { BiLoaderCircle } from "react-icons/bi";
import { TiTick } from "react-icons/ti";
import { IoIosSearch } from "react-icons/io";
import { useState } from "react";

type TaskType = {
  task: string;
  totaltask: number;
  icon: React.ElementType;
  color: string;
  bg: string;
};

type DropdownType = {
  option: string;
};

const dropdowns: DropdownType[] = [
  { option: "All Status" },
  { option: "All Priority" },
  { option: "All Modules" },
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

type cards={
    task:string;
    description:string;
    module:string;
    email?:string;
    date:string;
    priority:string;
    status?:string;
}



const TasksPage = () => {
  const [form, setform] = useState(false);
  const [card, setcard]=useState<cards[]>([]);

  const handlechange = () => {
    setform(true);
  };
  
  const cancelchange=()=>{
    setform(false);
  }

  const addcard=()=>{
setcard([...card,{task:"",description:"",module:"",date:"",priority:""}])
  }

  const updatecard=()=>{

  }
  return (
    <>
      <div className="p-2 md:p-4">
        {/* Top stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-10">
          {tasks.map((data, index) => (
            <div
              key={index}
              className="border-2 border-gray-200 p-2 h-30 w-full rounded-md flex justify-between items-center md:justify-around pt-3 md:pt-5"
            >
              <div>
                <p className="text-sm font-bold">{data.task}</p>
                <h1
                  className="font-bold text-xl md:text-2xl"
                  style={{ color: data.color }}
                >
                  {data.totaltask}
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
              />
              <p className="text-gray-500">0/100</p>
            </div>
            <div className="flex flex-col gap-1 pb-3">
              <p>Description</p>
              <input
                type="text"
                className="border-2 border-gray-200 w-full h-20 p-2 rounded-md"
                placeholder="Enter task description...(Optional)"
              />
            </div>
            <div className="flex justify-between pb-3 gap-5">
              <div>
                <p>Assign Module</p>
                <select
                  name=""
                  id=""
                  className="border-2 border-gray-200 w-68 h-10 p-2 rounded-md"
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
                <p>Assign Module</p>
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
                />
              </div>
              <div>
                <p>Priority</p>
                <div className="flex flex-row gap-1">
                <div className="flex justify-around w-22 h-10 border-2 border-gray-200 rounded-md cursor-pointer hover:bg-green-200 hover:border-2 hover:border-green-500 ">
                    <input type="radio" className="accent-green-600 cursor-pointer" name="priority"/>
                    <p className="pt-1.5">Low</p>                  
                </div>
                <div className="flex justify-around w-22 h-10 border-2 border-gray-200 rounded-md cursor-pointer  hover:bg-orange-200 hover:border-2 hover:border-orange-500 ">
                    <input type="radio" className="accent-orange-600 cursor-pointer" name="priority"/>
                    <p className="pt-1.5">Medium</p>                  
                </div>
                <div className="flex justify-around w-22 h-10 border-2 border-gray-200 rounded-md cursor-pointer  hover:bg-red-200 hover:border-2 hover:border-red-500 ">
                    <input type="radio" className="accent-red-600 cursor-pointer" name="priority"/>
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
                  <option value="">Select Module</option>
                </select>
              </div>
              <div className="flex justify-end pt-10 gap-4">
                <button className="w-24 h-10 p-1 bg-white border-2 border-gray-200 rounded-md cursor-pointer" onClick={cancelchange}>Cancel</button>
                <button className="w-24 h-10 p-1 bg-amber-500 rounded-md cursor-pointer">Save Entry</button>
              </div>
          </div>
          {/* </div> */}
        </div>
      )}
    </>
  );
};

export default TasksPage;
