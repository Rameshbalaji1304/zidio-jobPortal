
import React, { useEffect, useState } from "react";
import { getApplicationsByRecruiter, updateApplicationStatus } from "../../services/applicationService";
import { toast } from "react-toastify";

const RecruiterApplications = () => {
  const [recruiterId, setRecruiterId] = useState("");
  const [applications, setApplications] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  const load = async (id) => {
    if (!id) return toast.info("Enter recruiter ID");
    try {
      const res = await getApplicationsByRecruiter(Number(id));
      setApplications(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load applications");
    }
  };

  const changeStatus = async (appId, status) => {
    if (!window.confirm(`Change status to ${status}?`)) return;
    try {
      setLoadingId(appId);
      await updateApplicationStatus(appId, status);
      toast.success("Status updated");
      await load(recruiterId);
    } catch (error) {
      console.error(error);
      toast.error("Failed to update status");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4">Applicants</h2>

      <div className="mb-4 flex gap-2">
        <input
          type="number"
          placeholder="Recruiter ID"
          value={recruiterId}
          onChange={(e) => setRecruiterId(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={() => load(recruiterId)} className="bg-blue-600 text-white px-4 py-2 rounded">
          Load Applicants
        </button>
      </div>

      {applications.length === 0 ? (
        <p className="text-gray-500">No applicants found.</p>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <div key={app.id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">Student ID: {app.studentId}</h3>
                  <p className="text-sm text-gray-600">Job ID: {app.jobId} • Applied: {new Date(app.appliedAt).toLocaleString()}</p>
                </div>
                <div className="text-sm">
                  <span className="px-3 py-1 rounded bg-gray-100 mr-2">{app.status}</span>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => changeStatus(app.id, "SHORTLISTED")}
                  disabled={loadingId === app.id}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Shortlist
                </button>
                <button
                  onClick={() => changeStatus(app.id, "REJECTED")}
                  disabled={loadingId === app.id}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Reject
                </button>
                <button
                  onClick={() => changeStatus(app.id, "HIRED")}
                  disabled={loadingId === app.id}
                  className="bg-blue-600 text-white px-3 py-1 rounded"
                >
                  Hire
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecruiterApplications;