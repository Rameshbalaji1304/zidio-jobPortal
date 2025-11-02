import React, { useState } from "react";
import { createRecruiter } from "../../services/recruiterService";
import { toast } from "react-toastify";

const AddRecruiter = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    companyWebsite: "",
    designation: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createRecruiter(form);
    toast.success("Recruiter added!");
    setForm({
      name: "",
      email: "",
      phone: "",
      companyName: "",
      companyWebsite: "",
      designation: "",
    });
  };

  return (
    <div className="p-6 flex justify-center">
      <form onSubmit={handleSubmit} className="w-96 bg-white p-6 shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Add Recruiter</h2>
        {Object.keys(form).map((key) => (
          <input
            key={key}
            placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className="border p-2 w-full mb-2 rounded"
          />
        ))}
        <button className="bg-blue-600 text-white w-full py-2 rounded">
          Save
        </button>
      </form>
    </div>
  );
};

export default AddRecruiter;