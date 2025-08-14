"use client";
import AdminHeader from "@/components/AdminHeader";
import React, { useState } from "react";

type Field = {
  name: string;
  placeholder: string;
  goals?: string;
};

// Step mapping
const steps: Record<string, Field[]> = {
  step1: [
    { name: "Company Name", placeholder: "Enter the name of your company" },
    { name: "Address", placeholder: "Enter an address of your company" },
    { name: "Select area of operation", placeholder: "Select the area of your operation" },
    { goals: "Your Goals", name: "Monthly Egg Production (in numbers)", placeholder: "Enter the goal of the month" },
  ],
  step2: [
    { name: "Source of Egg", placeholder: "Do you own a poultry farm?" },
  ],
  step3: [
    { name: "Farm Name", placeholder: "Enter the name of your farm" },
    { name: "Pen Name", placeholder: "Enter an address of your pen" },
    { name: "Contact Person's Name(Optional)", placeholder: "Enter the name of contact person" },
    { name: "Contact Person's Number(Optional)", placeholder: "Enter the number" },
    { name: "Address", placeholder: "Enter an address of your farm" },
    { name: "Select breed feeds", placeholder: "Select an option" },
    { name: "Flock size", placeholder: "Enter the size of flock" },
    { name: "Flock's DOB", placeholder: "Enter the age of flock" },
    { name: "Area(in sq ft.)", placeholder: "Enter an area of your farm" },
  ],
  step4: [
    { name: "Vendor Name", placeholder: "Enter the name of your vendor" },
    { name: "Address", placeholder: "Enter an address of your vendor" },
    { name: "Select Breed Options", placeholder: "Select an option" },
    { name: "Flock Size (Optional)", placeholder: "Enter the size of the flock" },
    { name: "Flock's DOB", placeholder: "Enter the age of the flock" },
  ],
};

const UserConfiguration = () => {
  const stepKeys = Object.keys(steps);
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // index to stepKeys
  const currentStepKey = stepKeys[currentStepIndex];
  const currentFields = steps[currentStepKey];

  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (currentStepIndex < stepKeys.length - 1) setCurrentStepIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentStepIndex > 0) setCurrentStepIndex((prev) => prev - 1);
  };

  const handleSave = () => {
    console.log("Form data:", formData);
    alert("Data saved successfully!");
  };

  return (
    <div className="grid grid-cols-1 gap-2 p-7 items-stretch">
      <p className="text-sm text-gray-500">
        Step {currentStepIndex + 1} of {stepKeys.length}
      </p>
      <h1 className="text-xl">Setup your Poultry Profile</h1>
      <p className="text-sm">
        Let us know about your flock size, hatchery type and goals. This helps us provide better insights and support.
      </p>

      <div className="w-full shadow-2xl rounded-2xl border-2 border-gray-200 p-5">
        {currentFields.map((field) => (
          <div key={field.name} className="mb-5">
            <p className="text-sm text-gray-500 pb-2">{field.name}</p>
            <input
              className="w-full border-2 text-sm px-4 py-2 rounded-2xl border-gray-300"
              placeholder={field.placeholder}
              value={formData[field.name] || ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          </div>
        ))}

        <div className="flex justify-between mt-4">
          {currentStepIndex > 0 && (
            <button
              onClick={handleBack}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Back
            </button>
          )}

          {currentStepIndex < stepKeys.length - 1 ? (
            <button
              onClick={handleNext}
              className="ml-auto px-4 py-2 bg-black text-white rounded"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="ml-auto px-4 py-2 bg-green-600 text-white rounded"
            >
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserConfiguration;
