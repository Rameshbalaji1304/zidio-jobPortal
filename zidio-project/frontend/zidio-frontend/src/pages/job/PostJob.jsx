
import React, { useState } from "react";
import { createJob } from "../../services/jobService";
import { toast } from "react-toastify";

const initialForm = {
  title: "",
  description: "",
  location: "",
  company: "",
  salary: "",
  jobType: "Full-Time",
};

const PostJob = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!form.title.trim()) return "Title is required";
    if (!form.description.trim()) return "Description is required";
    if (!form.location.trim()) return "Location is required";
    if (!form.company.trim()) return "Company is required";
    if (form.salary === "" || Number.isNaN(Number(form.salary))) return "Salary must be a number";
    if (!form.jobType.trim()) return "Job type is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      toast.error(err);
      return;
    }

    const payload = {
      title: form.title,
      description: form.description,
      location: form.location,
      company: form.company,
      salary: Number(form.salary),
      jobType: form.jobType,
    };

    try {
      setLoading(true);
      await createJob(payload);
      toast.success("Job posted successfully!");
      setForm(initialForm);
    } catch (error) {
      console.error(error);
      const msg =
        error?.response?.data?.message ||
        error?.response?.data ||
        error?.message ||
        "Failed to post job";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Post a Job</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow">
        <label className="block mb-2">
          <span className="text-sm font-medium">Title</span>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="mt-1 block w-full border rounded p-2"
            placeholder="Senior Java Backend Developer"
            required
          />
        </label>

        <label className="block mb-2">
          <span className="text-sm font-medium">Description</span>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="mt-1 block w-full border rounded p-2 h-28"
            placeholder="Full job description..."
            required
          />
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
          <label className="block">
            <span className="text-sm font-medium">Location</span>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="mt-1 block w-full border rounded p-2"
              placeholder="Bangalore"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Company</span>
            <input
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="mt-1 block w-full border rounded p-2"
              placeholder="Zidio Tech Pvt Ltd"
              required
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <label className="block">
            <span className="text-sm font-medium">Salary (INR)</span>
            <input
              type="number"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
              className="mt-1 block w-full border rounded p-2"
              placeholder="800000"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Job Type</span>
            <select
              value={form.jobType}
              onChange={(e) => setForm({ ...form, jobType: e.target.value })}
              className="mt-1 block w-full border rounded p-2"
            >
              <option>Full-Time</option>
              <option>Part-Time</option>
              <option>Internship</option>
              <option>Contract</option>
            </select>
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Posting..." : "Post Job"}
          </button>
          <button
            type="button"
            onClick={() => setForm(initialForm)}
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostJob;