
import React, { useEffect, useState } from "react";
import { getApplicationsByStudent } from "../../services/applicationService";
import { toast } from "react-toastify";

const StudentApplications = () => {
  const [studentId, setStudentId] = useState("");
  const [applications, setApplications] = useState([]);

  const load = async (id) => {
    if (!id) {
      toast.info("Enter your student ID to load applications");
      return;
    }
    try {
      const res = await getApplicationsByStudent(Number(id));
      setApplications(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load applications");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4">My Applications</h2>

      <div className="mb-4 flex gap-2">
        <input
          type="number"
          placeholder="Student ID"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={() => load(studentId)} className="bg-blue-600 text-white px-4 py-2 rounded">
          Load
        </button>
      </div>

      {applications.length === 0 ? (
        <p className="text-gray-500">No applications found.</p>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <div key={app.id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">Job ID: {app.jobId}</h3>
                  <p className="text-sm text-gray-600">Applied at: {new Date(app.appliedAt).toLocaleString()}</p>
                </div>
                <div className="text-sm">
                  <span className="px-3 py-1 rounded-full bg-gray-100">{app.status}</span>
                </div>
              </div>
              <div className="mt-2 text-sm text-gray-700">
                Recruiter ID: {app.recruiterId ?? "—"}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentApplications;