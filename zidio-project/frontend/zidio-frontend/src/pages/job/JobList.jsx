import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkIfApplied } from "../../services/applicationService";
import { useAuth } from "../../context/AuthContext";

const JobList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState({});

  useEffect(() => {
    //add api endpoints
    setJobs([
      { id: 1, title: "Java Developer", jobType: "Full-time", salary: 60000, recruiterId: 10 },
      { id: 2, title: "React Developer", jobType: "Internship", salary: 30000, recruiterId: 11 },
    ]);
  }, []);

  useEffect(() => {
    const fetchAppliedStatus = async () => {
      if (user?.role === "STUDENT") {
        const results = {};
        for (const job of jobs) {
          const applied = await checkIfApplied(user.id, job.id);
          results[job.id] = applied;
        }
        setAppliedJobs(results);
      }
    };
    fetchAppliedStatus();
  }, [jobs, user]);

  const renderActionButton = (job) => {
    if (!user) {
      return (
        <button
          onClick={() => navigate("/login")}
          className="mt-2 bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700"
        >
          Login to Apply
        </button>
      );
    }

    if (user.role === "STUDENT") {
      if (appliedJobs[job.id]) {
        return (
          <button
            disabled
            className="mt-2 bg-gray-400 text-white px-4 py-1 rounded cursor-not-allowed"
          >
            Applied
          </button>
        );
      }
      return (
        <button
          onClick={() =>
            navigate(`/apply?jobId=${job.id}&recruiterId=${job.recruiterId}`)
          }
          className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
        >
          Apply
        </button>
      );
    }

    if (user.role === "RECRUITER") {
      return (
        <span className="mt-2 text-sm text-gray-600 italic">
          Recruiters cannot apply
        </span>
      );
    }

    if (user.role === "ADMIN") {
      return (
        <span className="mt-2 text-sm text-gray-600 italic">
          Admin view only
        </span>
      );
    }
  };

  return (
    <div className="grid gap-4">
      {jobs.map((job) => (
        <div
          key={job.id}
          className="border p-4 rounded bg-white shadow-sm hover:shadow-md transition"
        >
          <h3 className="text-lg font-semibold">{job.title}</h3>
          <p className="text-gray-600">Type: {job.jobType}</p>
          <p className="text-gray-600">Salary: ₹{job.salary}</p>
          <p className="text-gray-600">Recruiter ID: {job.recruiterId}</p>
          {renderActionButton(job)}
        </div>
      ))}
    </div>
  );
};

export default JobList;