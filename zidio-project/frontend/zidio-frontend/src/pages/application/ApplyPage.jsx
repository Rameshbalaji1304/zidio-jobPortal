import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { applyForJob } from "../../services/applicationService";
import { useAuth } from "../../context/AuthContext";

const ApplyPage = () => {
  const { user } = useAuth(); // get current logged-in user
  const [searchParams] = useSearchParams();
  const jobIdFromURL = searchParams.get("jobId");
  const recruiterIdFromURL = searchParams.get("recruiterId");

  const [form, setForm] = useState({
    studentId: "",
    jobId: jobIdFromURL || "",
    recruiterId: recruiterIdFromURL || "",
  });

  useEffect(() => {
    if (user?.role === "STUDENT") {
      setForm((prev) => ({ ...prev, studentId: user.id }));
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.studentId || !form.jobId) {
      return toast.error("Missing student or job information");
    }

    try {
      await applyForJob({
        studentId: Number(form.studentId),
        jobId: Number(form.jobId),
        recruiterId: Number(form.recruiterId),
      });
      toast.success("Application submitted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to apply");
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Apply for Job</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="number"
          placeholder="Student ID"
          value={form.studentId}
          onChange={(e) => setForm({ ...form, studentId: e.target.value })}
          className="border p-2 w-full rounded bg-gray-100"
          readOnly
        />
        <input
          type="number"
          placeholder="Job ID"
          value={form.jobId}
          onChange={(e) => setForm({ ...form, jobId: e.target.value })}
          className="border p-2 w-full rounded bg-gray-100"
          readOnly
        />
        <input
          type="number"
          placeholder="Recruiter ID"
          value={form.recruiterId}
          onChange={(e) => setForm({ ...form, recruiterId: e.target.value })}
          className="border p-2 w-full rounded bg-gray-100"
          readOnly
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
        >
          Apply
        </button>
      </form>
    </div>
  );
};

export default ApplyPage;