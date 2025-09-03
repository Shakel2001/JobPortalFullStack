import React, { useState } from "react";
import { ArrowDownUp } from "lucide-react";

export default function CreateJobModal({ isOpen, onClose, onJobCreated }) {
  const [form, setForm] = useState({
    title: "",
    companyName: "",
    location: "",
    jobType: "FullTime",
    salaryMin: "",
    salaryMax: "",
    deadline: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const requiredFields = [
      "title",
      "companyName",
      "location",
      "jobType",
      "salaryMin",
      "salaryMax",
      "deadline",
      "description",
    ];

    const newErrors = {};

    requiredFields.forEach((field) => {
      if (!form[field] || form[field].toString().trim() === "") {
        newErrors[field] = "This field is required";
      }
    });

    if (form.salaryMin && Number(form.salaryMin) < 0) {
      newErrors.salaryMin = "Salary cannot be negative";
    }
    if (form.salaryMax && Number(form.salaryMax) < 0) {
      newErrors.salaryMax = "Salary cannot be negative";
    }

    if (
      form.salaryMin &&
      form.salaryMax &&
      Number(form.salaryMin) > Number(form.salaryMax)
    ) {
      newErrors.salaryMin = "Min salary cannot be greater than max salary";
      newErrors.salaryMax = "Max salary cannot be less than min salary";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const saveJob = async (status) => {
    try {
      if (status === "published" && !validateForm()) return;

      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, status }),
      });

      if (!res.ok) throw new Error("Failed to save job");

      alert(status === "draft" ? "Draft saved!" : "Job published!");

      // ✅ Refresh parent job list
      if (onJobCreated) await onJobCreated();

      // Reset form
      setForm({
        title: "",
        companyName: "",
        location: "",
        jobType: "FullTime",
        salaryMin: "",
        salaryMax: "",
        deadline: "",
        description: "",
      });

      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  if (!isOpen) return null;

  const inputClass = (field) =>
    `w-full h-12 border rounded-lg px-3 focus:ring-2 focus:ring-purple-500 ${
      errors[field] ? "border-red-500" : "border-gray-300"
    }`;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[700px] relative">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Create Job Opening
        </h2>

        <div className="grid grid-cols-2 gap-6">
          {/* Job Title */}
          <div>
            <label className="block text-sm font-medium mb-2">Job Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className={inputClass("title")}
              placeholder="Full Stack Developer"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>
            )}
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-sm font-medium mb-2">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              className={inputClass("companyName")}
              placeholder="Amazon, Microsoft, Swiggy"
            />
            {errors.companyName && (
              <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium mb-2">Location</label>
            <select
              name="location"
              value={form.location}
              onChange={handleChange}
              className={inputClass("location")}
            >
              <option value="">Choose Preferred Location</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Chennai">Chennai</option>
              <option value="Remote">Remote</option>
            </select>
            {errors.location && (
              <p className="text-red-500 text-sm mt-1">{errors.location}</p>
            )}
          </div>

          {/* Job Type */}
          <div>
            <label className="block text-sm font-medium mb-2">Job Type</label>
            <select
              name="jobType"
              value={form.jobType}
              onChange={handleChange}
              className={inputClass("jobType")}
            >
              <option value="FullTime">Full Time</option>
              <option value="PartTime">Part Time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
            {errors.jobType && (
              <p className="text-red-500 text-sm mt-1">{errors.jobType}</p>
            )}
          </div>

          {/* Salary Range */}
          <div>
            <label className="block text-sm font-medium mb-2">Salary Range</label>
            <div className="flex gap-3">
              {/* Min Salary */}
              <div className="flex-1">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-500">
                    <ArrowDownUp size={16} />
                  </span>
                  <input
                    type="number"
                    name="salaryMin"
                    value={form.salaryMin}
                    onChange={handleChange}
                    className={`w-full h-12 rounded-lg pl-12 pr-3 focus:ring-2 focus:ring-purple-500 ${
                      errors.salaryMin ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="₹0"
                    min={0}
                  />
                </div>
                {errors.salaryMin && (
                  <p className="text-red-500 text-sm mt-1">{errors.salaryMin}</p>
                )}
              </div>

              {/* Max Salary */}
              <div className="flex-1">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-500">
                    <ArrowDownUp size={16} />
                  </span>
                  <input
                    type="number"
                    name="salaryMax"
                    value={form.salaryMax}
                    onChange={handleChange}
                    className={`w-full h-12 rounded-lg pl-12 pr-3 focus:ring-2 focus:ring-purple-500 ${
                      errors.salaryMax ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="₹12,00,000"
                    min={0}
                  />
                </div>
                {errors.salaryMax && (
                  <p className="text-red-500 text-sm mt-1">{errors.salaryMax}</p>
                )}
              </div>
            </div>
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-sm font-medium mb-2">Application Deadline</label>
            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              className={inputClass("deadline")}
            />
            {errors.deadline && (
              <p className="text-red-500 text-sm mt-1">{errors.deadline}</p>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="mt-6">
          <label className="block text-sm font-medium mb-2">Job Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className={`w-full border rounded-lg px-3 py-3 focus:ring-2 focus:ring-purple-500 ${
              errors.description ? "border-red-500" : "border-gray-300"
            }`}
            rows="4"
            placeholder="Please share a description to let the candidate know more about the job role"
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-8 flex justify-between">
          <button
            onClick={() => saveJob("draft")}
            className="border px-6 py-2 rounded-lg hover:bg-gray-100"
          >
            Save Draft
          </button>
          <button
            onClick={() => saveJob("published")}
            className="px-8 py-2 rounded-lg text-white shadow-md"
            style={{
              background: "linear-gradient(180deg, #A128FF 0%, #6100AD 113.79%)",
            }}
          >
            Publish »
          </button>
        </div>
      </div>
    </div>
  );
}
