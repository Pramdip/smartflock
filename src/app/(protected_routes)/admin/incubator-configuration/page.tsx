"use client";;        
import { useState } from "react";
import { FaCalculator } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
type Setup = {
  name: string;
  placeholder: string;
  log?:string;
};

type Incubator = {
  meta: { stage: string }[]; // ← array of stages
  setup: Setup[];
};



const setups: Record<string, Incubator> = {
  step1: {
    meta: [
      { stage: "Multi-stage Fixed Rack" },
      { stage: "Multi-stage Buggy Loading" },
      { stage: "Single-stage Buggy Loading" }
    ],
    setup: [
      { name: "Incubator Row", placeholder: "Hatcher" },
      { name: "Incubator Name", placeholder: "Each incubator name" },
      { name: "Manufacturer", placeholder: "Enter the manufacturer" },
      { name: "Manufacture Date", placeholder: "mm/dd/yyyy" },
      { name: "Setup Date", placeholder: "mm/dd/yyyy" },
      { name: "Number of eggs per tray", placeholder: "Eggs per tray" },
      { name: "Total number of trays", placeholder: "Enter total trays" },
      { name: "Total number of buggies in incubator", placeholder: "Enter total buggies" }
    ],
  },


};

  const Incubatorconfiguration = () => {
     const stepKeys = setups.step1.meta; // ["step1", "step2", "step3", "step4"]
     const stepinclubator=setups.step1.setup
      const [currentStepIndex, setCurrentStepIndex] = useState(0);
      


      
      
  return (<>
  <div className="m-7">
    <div>
      <h1 className="text-xl mb-2">Select Inclubator</h1>
    <select name="" id="" className=" rounded-md p-2 w-60 text-sm border-2 border-gray-200">
      {stepKeys.map((data)=>(
        <>
        <option value="">{data.stage}</option>
        </>
      ))

      
      }
    </select>
    </div>

    <div className="h-150 w-full rounded-md shadow-2xl p-5">
      
      <div className=" flex flex-col flex-wrap h-110 w-full gap-5">
        {stepinclubator.map((data)=>(
          <>
          <div className=" mr-10">
            <p className="text-sm m-2">{data.name}</p>
            <input type="text" className="border-2 border-gray-200 p-1 text-sm rounded-md w-full" placeholder={data.placeholder}></input>
          </div>
          </>
        ))

        }


      </div>
      <div className=" w-full p-5 rounded-md border-2 border-gray-200 bg-green-100 text-black" >
        <label htmlFor="">
          <FaCalculator />
        <p className="text-sm">Incubator’s Maximum Egg Capacity</p></label>
        <h1 className="text-2xl font-extrabold text-green-400">0 eggs</h1>

      </div>
      

    </div>
    <div className=" flex justify-end gap-2"> 
      <button className=" border-2 bg-white p-1 w-60 mt-5 text-sm rounded-md"> + Add Another Inclubator </button>
      <button className=" border-2 border-amber-500 bg-amber-500 p-1 w-40 mt-5 text-sm rounded-md"> Save </button>
    </div>

    <div className=" mt-5">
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
    <tr className="text-center">
      <td className="p-2">101</td>
      <td className="p-2 text-left">Hatcher</td>
      <td className="p-2 text-left">Sora</td>
      <td className="p-2">05/05/2025</td>
      <td className="p-2">07/07/2025</td>
      <td className="p-2">450</td>
      <td className="p-2">5</td>
      <td className="p-2">
        <button className="px-2 py-1 bg-blue-500 text-white rounded">Edit</button>
      </td>
    </tr>
  </tbody>
</table>



    </div>
  </div>
  </>);
};

export default Incubatorconfiguration;
