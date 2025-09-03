import React, { useState, useEffect, useCallback } from "react";
import CreateJobModal from "./CreateJobModal";
import JobList from "./JobList";

export default function JobPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/jobs/published", { cache: "no-store" });
      const data = await res.json();
      setJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch jobs", err);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  return (
    <div className="p-6">
      <button
        onClick={() => setIsModalOpen(true)}
        className="mb-6 px-4 py-2 bg-purple-600 text-white rounded-lg"
      >
        Create Job
      </button>

      <CreateJobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onJobCreated={fetchJobs} // ✅ stable reference
      />

      <JobList jobs={jobs} loading={loading} />
    </div>
  );
}
