import React from "react";
import { Search, MapPin, Briefcase } from "lucide-react";

function SearchBar() {
  return (
    <div
      className="flex items-center justify-between bg-white shadow-sm"
      style={{
        width: "100%",
        // maxWidth: "1200px",
        margin: "30px auto",
        height: "80px",
        borderBottom: "2px solid #ccc",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        padding: "0 24px",
        gap: "20px"
      }}
    >
      {/* Search by Job Title */}
      <div className="flex items-center gap-3 text-gray-500 w-1/3">
        <Search size={22} />
        <input
          type="text"
          placeholder="Search By Job Title, Role"
          className="w-full outline-none text-gray-700 placeholder-gray-400 text-sm"
        />
      </div>

      {/* Divider */}
      <div className="w-px h-10 bg-gray-300" />

      {/* Location */}
      <div className="flex items-center gap-3 text-gray-500 w-1/4">
        <MapPin size={22} />
        <select className="w-full outline-none text-gray-700 text-sm bg-transparent">
          <option>Preferred Location</option>
          <option>Bangalore</option>
          <option>Hyderabad</option>
          <option>Remote</option>
        </select>
      </div>

      {/* Divider */}
      <div className="w-px h-10 bg-gray-300" />

      {/* Job Type */}
      <div className="flex items-center gap-3 text-gray-500 w-1/4">
        <Briefcase size={22} />
        <select className="w-full outline-none text-gray-700 text-sm bg-transparent">
          <option>Job type</option>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
        </select>
      </div>

      {/* Divider */}
      <div className="w-px h-10 bg-gray-300" />

      {/* Salary Range */}
      <div className="flex flex-col w-1/4 px-2">
        <label className="text-sm text-gray-500">Salary Per Month</label>
        <input
          type="range"
          min="20000"
          max="100000"
          className="w-full accent-black"
        />
        <span className="text-sm text-gray-600">₹50k - ₹80k</span>
      </div>
    </div>
  );
}

export default SearchBar;
