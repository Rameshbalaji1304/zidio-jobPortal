import React, { useState } from "react";
import { createStudent } from "../../services/studentService";
import { toast } from "react-toastify";

const AddStudent = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    skills: "",
    resumeUrl: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createStudent(form);
    toast.success("Student added!");
    setForm({
      name: "",
      email: "",
      phone: "",
      education: "",
      skills: "",
      resumeUrl: "",
    });
  };

  return (
    <div className="p-6 flex justify-center">
      <form onSubmit={handleSubmit} className="w-96 bg-white p-6 shadow rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Add Student</h2>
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

export default AddStudent;