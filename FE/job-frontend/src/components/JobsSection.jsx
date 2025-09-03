// JobsSection.jsx
import React, { useEffect, useState } from "react";
import JobCard from "./JobCard";

function formatINR(val) {
  if (val == null) return "";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(val);
}

export default function JobsSection() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch("/api/jobs/published");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const arr = Array.isArray(data)
          ? data
          : data.jobs && Array.isArray(data.jobs)
          ? data.jobs
          : [];
        if (mounted) setJobs(arr);
      } catch (err) {
        console.error("Fetch error:", err);
        if (mounted) setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div className="p-4 text-center">Loading jobs...</div>;
  if (error) return <div className="p-4 text-center text-red-600">Error: {error}</div>;

  // Deduplicate by job.id
  const uniqueJobs = jobs.filter(
    (job, index, self) => index === self.findIndex((j) => j.id === job.id)
  );

  return (
    <div className="w-full flex justify-center">
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        style={{
          maxWidth: "1312px",
          padding: "20px",
        }}
      >
        {uniqueJobs.length === 0 ? (
          <p className="col-span-4 text-center text-gray-500">
            No jobs available
          </p>
        ) : (
          uniqueJobs.map((job) => (
            <JobCard
              key={job.id || job.title} // fallback in case id missing
              logo={job.logoUrl || "/src/assets/default-logo.png"}
              company={job.companyName}
              role={job.title}
              experience={job.experience}
              type={job.jobType}
              salary={job.salaryMax || job.salaryMin || 0}
              location={job.location}
              description={job.description}
              created_at={job.createdAt}
            />
          ))
        )}
      </div>
    </div>
  );
}
