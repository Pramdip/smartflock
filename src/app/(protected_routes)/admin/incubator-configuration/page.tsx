"use client";
import { useEffect, useState } from "react";
import { FaCalculator, FaCalendarAlt } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import { useForm, SubmitHandler } from "react-hook-form";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { HiMiniSquare3Stack3D } from "react-icons/hi2";

type Setup = {
  name: string;
  placeholder: string;
  placeholder2?: string;
  placeholder3?: string;
};

type cardlists = {
  id: number;
  role: string;
  Manufacture: string;
  date: string;
  eggs: number;
  total: number;
  buggies: number;
};

type Incubator = {
  stage: string;
};

const Incubators: Incubator[] = [
  { stage: "Multi-stage Fixed Rack" },
  { stage: "Multi-stage Buggy Loading" },
  { stage: "Single-stage Buggy Loading" },
];
const Setups: Setup[] = [
  {
    name: "Incubator Row",
    placeholder: "Hatcher-1",
    placeholder2: "Hatcher-2",
    placeholder3: "Hatcher-3",
  },
  { name: "Incubator Name", placeholder: "Each incubator name" },
  { name: "Manufacturer", placeholder: "Enter the manufacturer" },
  { name: "Manufacture Date", placeholder: "mm/dd/yyyy" },
  { name: "Setup Date", placeholder: "mm/dd/yyyy" },
  { name: "Number of eggs per tray", placeholder: "Eggs per tray" },
  { name: "Total number of trays", placeholder: "Enter total trays" },
  {
    name: "Total number of buggies in incubator",
    placeholder: "Enter total buggies",
  },
];

const Incubatorconfiguration = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Record<string, string>>();

  const [selectedStage, setSelectedStage] = useState("");

  const [submittedData, setsubmittedData] = useState<Record<string, string>[]>(
    []
  );

  const onSubmit: SubmitHandler<Record<string, string>> = (data) => {
    setsubmittedData((prev) => [...prev, data]);
  };
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <div className="m-7" data-aos="fade-up">
        <div>
          <h1 className="text-xl mb-2">Select Inclubator</h1>
          <select
            name=""
            id=""
            className="rounded-md p-2 w-60 text-sm border-2 border-gray-500"
            value={selectedStage}
            onChange={(e) => setSelectedStage(e.target.value)} 
          >
            <HiMiniSquare3Stack3D />
            {Incubators.map((data, i) => (
              <option key={i} value={data.stage}>
                {data.stage}
              </option>
            ))}
          </select>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="h-150 w-full rounded-md shadow-2xl p-5">
            <div className="flex flex-col flex-wrap h-110 w-full gap-5 ">
              {Setups.map((data) => {
                if (
                  data.name === "Total number of buggies in incubator" &&
                  selectedStage !== "Single-stage Buggy Loading"
                )
                  return null;

                return (
                  <div className="mr-10" key={data.name}>
                    <label className="text-sm m-2">{data.name}</label>
                    <div className="relative w-full">
                      {data.name === "Incubator Row" ? (
                        <select
                          {...register(data.name, {
                            required: `${data.name} is required`,
                          })}
                          className="border-2 p-2 rounded-md w-full border-gray-300 text-gray-500"
                          defaultValue="" 
                        >
                          <option value="">{data.placeholder}</option>
                          <option value={data.placeholder2}>
                            {data.placeholder2}
                          </option>
                          <option value={data.placeholder3}>
                            {data.placeholder3}
                          </option>
                        </select>
                      ) : (
                        <input
                          id={data.name}
                          type={
                            data.name === "Manufacture Date" ||
                            data.name === "Setup Date"
                              ? "date"
                              : "text"
                          }
                          placeholder={data.placeholder}
                          {...register(data.name, {
                            required: `${data.name} is required`,
                            maxLength: {
                              value: 100,
                              message: "Maximum 100 characters allowed",
                            },
                          })}
                          className={`border-2 p-2 rounded-md w-full pr-10 ${
                            errors[data.name]
                              ? "border-red-500"
                              : "border-gray-300"
                          }`}
                        />
                      )}
                    </div>

                    {/* Show error message */}
                    {errors[data.name] && (
                      <p className="text-red-500 text-sm">
                        {errors[data.name]?.message as string}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="w-full p-5 rounded-md border-2 border-gray-200 bg-green-100 text-black">
              <label htmlFor="">
                <FaCalculator />
                <p className="text-sm">Incubator’s Maximum Egg Capacity</p>
              </label>
              <h1 className="text-2xl font-extrabold text-green-400">0 eggs</h1>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button className="border-2 bg-white p-1 w-60 mt-5 text-sm rounded-md">
              + Add Another Inclubator
            </button>
            <button
              className="border-2 border-amber-500 bg-amber-500 p-1 w-40 mt-5 text-sm rounded-md"
              type="submit"
            >
              Save
            </button>
          </div>
        </form>

        <div className="mt-5">
          <table className="w-full text-sm">
            {/* Table Header */}
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-center">Inclubator Id</th>
                <th className="p-2 text-left">Inclubator Role</th>
                <th className="p-2 text-left">Manufacturer</th>
                <th className="p-2 text-center">Setup Date</th>
                <th className="p-2 text-center">No of Eggs per Tray</th>
                <th className="p-2 text-center">Total no of Tray</th>
                <th className="p-2 text-center">Total number of buggies</th>
                <th className="p-2 text-center">Action</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {submittedData.map((data, index) => (
                <tr className="text-center" key={index}>
                  <td className="p-2">{data["Incubator Row"]}</td>
                  <td className="p-2 text-left">{data["Incubator Name"]}</td>
                  <td className="p-2 text-left">{data["Manufacturer"]}</td>
                  <td className="p-2">{data["Manufacture Date"]}</td>
                  <td className="p-2">{data["Setup Date"]}</td>
                  <td className="p-2">{data["Number of eggs per tray"]}</td>
                  <td className="p-2">{data["Total number of trays"]}</td>
                  <td className="p-2">
                    <div className="flex justify-center">
                      <FaEdit className="cursor-pointer" />
                      <MdDelete className="cursor-pointer" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Incubatorconfiguration;
