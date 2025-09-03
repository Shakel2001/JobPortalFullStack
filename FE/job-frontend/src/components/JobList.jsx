import React from "react";

export default function JobList({ jobs, loading }) {
  if (loading) return <p className="text-center text-gray-600">Loading jobs...</p>;
  if (!jobs.length) return <p className="text-center text-red-500">No jobs found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Available Jobs</h2>
      <div className="grid gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="p-6 border rounded-xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">{job.title}</h3>
            <p className="text-gray-600">{job.companyName} — {job.location}</p>
            <p className="text-sm text-gray-500 mt-2">
              {job.jobType} | {job.experience || "N/A"} | ₹{job.salaryMin} - ₹{job.salaryMax}
            </p>
            <p className="mt-3 text-gray-700">{job.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
