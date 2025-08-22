"use client";
import React, { useEffect, useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";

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
      info: "Let us know about your flock size, hatchery type, and goals. This helps us provide better insights and support.",
    },
    fields: [
      { name: "Company Name", placeholder: "Enter the name of your company" },
      { name: "Address", placeholder: "Enter an address of your company" },
      {
        name: "Select area of operation",
        placeholder: "Select the area of your operation",
      },
      {
        name: "Monthly Egg Production (in numbers)",
        goals: "Your Goals",
        placeholder: "Enter the goal of the month",
      },
    ],
  },
  step2: {
    meta: {
      step: "Step 2 of 4",
      header: "Source of Egg",
    },
    fields: [
      { name: "Source of Egg", placeholder: "Do you own a poultry farm?" },
    ],
  },
  step3: {
    meta: {
      step: "Step 3 of 4",
      header: "Farm Details",
    },
    fields: [
      { name: "Farm Name", placeholder: "Enter the name of your farm" },
      { name: "Pen Name", placeholder: "Enter an address of your pen" },
      {
        name: "Contact Person's Name(Optional)",
        placeholder: "Enter the name of contact person",
      },
      {
        name: "Contact Person's Number(Optional)",
        placeholder: "Enter the number",
      },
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
      {
        name: "Flock Size (Optional)",
        placeholder: "Enter the size of the flock",
      },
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
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    currentStep.fields.forEach((field) => {
      if (!formData[field.name] || formData[field.name].trim() === "") {
        newErrors[field.name] = `${field.name} is required`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return; 
    if (currentStepIndex < stepKeys.length - 1)
      setCurrentStepIndex((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentStepIndex > 0) setCurrentStepIndex((prev) => prev - 1);
  };

  const handleSave = () => {
    if (!validateStep()) return;
    console.log("Form data:", formData);
    alert("Data saved successfully!");
  };

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div
      className="grid grid-cols-1 gap-2 p-7 items-stretch font-bold"
      data-aos="fade-up"
    >
    
      <p className="text-sm text-gray-500">{currentStep.meta.step}</p>
      <h1 className="text-xl">{currentStep.meta.header}</h1>
      {currentStep.meta.info && (
        <p className="text-sm mb-5">{currentStep.meta.info}</p>
      )}

      {/* Form Fields */}
      <form action="">
        <div className="w-full shadow-2xl rounded-md border-2 border-gray-200 p-5">
          {currentStep.fields.map((field) => (
            <div key={field.name} className="mb-5">
              <p className="text-sm text-gray-500 pb-2">{field.name}</p>

              <div className="relative">
                <input
                  className={`w-full border-2 text-sm px-4 py-2 rounded-md 
    ${errors[field.name] ? "border-red-500" : "border-gray-300"} 
    ${field.name === "Address" ? "pr-10" : ""}`}
                  placeholder={field.placeholder}
                  value={formData[field.name] || ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                />
                {field.name === "Address" && (
                  <FaLocationDot className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                )}
              </div>

              {/* ⭐ Show error if exists */}
              {errors[field.name] && (
                <p className="text-red-500 text-xs mt-1">
                  {errors[field.name]}
                </p>
              )}
            </div>
          ))}
        </div>
      </form>

      {/* Navigation Buttons */}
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
            className="ml-auto px-4 py-2 bg-black text-white rounded"
          >
            Save
          </button>
        )}
      </div>
    </div>
  );
};

export default UserConfiguration;
