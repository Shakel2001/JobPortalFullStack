import React from "react";
import defaultLogo from "../assets/default-logo.png";
import ExpLogo from "../assets/ExpLogo.png";
import OnSiteLogo from "../assets/OnSiteLogo.png";
import SalaryLogo from "../assets/SalaryLogo.png";

// Function to format salary to LPA
function formatSalary(salary) {
  if (!salary || isNaN(salary)) return "N/A"; // handle missing or invalid

  const maxSalary = parseInt(salary);
  const lpa = Math.round(maxSalary / 100000);
  return `${lpa} LPA`;
}


// Function to calculate time ago
function timeAgo(createdAt) {
  if (!createdAt) return "Just now";

  const created = new Date(createdAt.replace(" ", "T"));
  if (isNaN(created)) return "Just now";

  const now = new Date();
  const diffMs = now.getTime() - created.getTime();
  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (years > 0) return `${years}y Ago`;
  if (months > 0) return `${months}mo Ago`;
  if (weeks > 0) return `${weeks}w Ago`;
  if (days > 0) return `${days}d Ago`;
  if (hours > 0) return `${hours}h Ago`;
  if (minutes > 0) return `${minutes}m Ago`;
  return "Just now";
}

function JobCard({ logo, role, experience, type, salary, description, created_at }) {
  return (
    <div
      className="bg-white shadow-md flex flex-col justify-between hover:shadow-lg transition"
      style={{
        width: "316px",
        height: "360px",
        borderRadius: "12px",
        transform: "rotate(0deg)",
        opacity: 1,
        boxShadow: "0px 0px 14px 0px #D3D3D326",
      }}
    >
      {/* Top Section */}
      <div className="flex justify-between items-start p-5">
        <img
          src={logo && logo.trim() !== "" ? logo : defaultLogo}
          alt="Company logo"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = defaultLogo;
          }}
          className="w-12 h-12 rounded-lg object-cover"
        />
        <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-medium">
          {timeAgo(created_at)}
        </span>
      </div>

      {/* Job Details */}
      <div className="mt-4 flex-1 px-5">
        <h3 className="font-bold text-lg">{role}</h3>

        {/* Exp, Type, Salary */}
        <div className="flex flex-nowrap items-center justify-between mt-3 text-gray-600 text-xs">
          <div className="flex items-center gap-1">
            <img src={ExpLogo} alt="Experience" className="w-3.5 h-3.5" />
            <span>{experience}</span>
          </div>
          <div className="flex items-center gap-1">
            <img src={OnSiteLogo} alt="Job Type" className="w-3.5 h-3.5" />
            <span>{type}</span>
          </div>
          <div className="flex items-center gap-1">
            <img src={SalaryLogo} alt="Salary" className="w-3.5 h-3.5" />
            <span>{formatSalary(salary)}</span>
          </div>
        </div>

        {/* Description */}
        {description && (
  <div className="mt-3 text-gray-600 text-sm space-y-1 line-clamp-3">
    {description.split("\n").map((line, i) => (
      <p key={i} className="m-0 flex items-start gap-1">
        <span>•</span>
        <span>{line}</span>
      </p>
    ))}
  </div>
)}

      </div>

      {/* Apply Button */}
      <div className="px-5 pb-5">
        <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition">
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default JobCard;
