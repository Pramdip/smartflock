"use client";
import React, { useState } from "react";

type Field = {
  name: string;
  placeholder?: string;
  goals?: string;
};

type Step = {
  meta: {
    step: string;
    header: string;
    info?: string;
  };
  fields: Field[];
};

// Step mapping
const steps: Record<string, Step> = {
  step1: {
    meta: {
      step: "Step 1 of 4",
      header: "Set Up Your Poultry Profile",
      info:
        "Let us know about your flock size, hatchery type, and goals. This helps us provide better insights and support.",
    },
    fields: [
      { name: "Company Name", placeholder: "Enter the name of your company" },
      { name: "Address", placeholder: "Enter an address of your company" },
      { name: "Select area of operation", placeholder: "Select the area of your operation" },
      { name: "Monthly Egg Production (in numbers)", goals: "Your Goals", placeholder: "Enter the goal of the month" },
    ],
  },
  step2: {
    meta: {
      step: "Step 2 of 4",
      header: "Source of Egg",
    },
    fields: [{ name: "Source of Egg", placeholder: "Do you own a poultry farm?" }],
  },
  step3: {
    meta: {
      step: "Step 3 of 4",
      header: "Farm Details",
    },
    fields: [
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
  },
  step4: {
    meta: {
      step: "Step 4 of 4",
      header: "Vendor Details",
    },
    fields: [
      { name: "Vendor Name", placeholder: "Enter the name of your vendor" },
      { name: "Address", placeholder: "Enter an address of your vendor" },
      { name: "Select Breed Options", placeholder: "Select an option" },
      { name: "Flock Size (Optional)", placeholder: "Enter the size of the flock" },
      { name: "Flock's DOB", placeholder: "Enter the age of the flock" },
    ],
  },
};

const UserConfiguration = () => {
  const stepKeys = Object.keys(steps); // ["step1", "step2", "step3", "step4"]
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStepKey = stepKeys[currentStepIndex];
  const currentStep = steps[currentStepKey];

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
    <div className="grid grid-cols-1 gap-2 p-7 items-stretch font-bold">
      {/* Step Header */}
      <p className="text-sm text-gray-500">{currentStep.meta.step}</p>
      <h1 className="text-xl">{currentStep.meta.header}</h1>
      {currentStep.meta.info && <p className="text-sm mb-5">{currentStep.meta.info}</p>}

      {/* Form Fields */}
      <div className="w-full shadow-2xl rounded-md border-2 border-gray-200 p-5">
        {currentStep.fields.map((field) => (
          <div key={field.name} className="mb-5">
            <p className="text-sm text-gray-500 pb-2">{field.name}</p>
            <input
              className="w-full border-2 text-sm px-4 py-2 rounded-md border-gray-300"
              placeholder={field.placeholder}
              value={formData[field.name] || ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          </div>
        ))}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-4">
          {currentStepIndex > 0 && (
            <button onClick={handleBack} className="px-4 py-2 bg-gray-300 rounded">
              Back
            </button>
          )}

          {currentStepIndex < stepKeys.length - 1 ? (
            <button onClick={handleNext} className="ml-auto px-4 py-2 bg-black text-white rounded">
              Next
            </button>
          ) : (
            <button onClick={handleSave} className="ml-auto px-4 py-2 bg-black text-white rounded">
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserConfiguration;
