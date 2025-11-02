import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../../services/studentService";
import { toast } from "react-toastify";

const StudentList = () => {
  const [students, setStudents] = useState([]);

  const load = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  const remove = async (id) => {
    if (window.confirm("Delete this student?")) {
      await deleteStudent(id);
      toast.success("Deleted successfully");
      load();
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Student List</h1>
      <table className="min-w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Phone</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td className="p-2 border">{s.name}</td>
              <td className="p-2 border">{s.email}</td>
              <td className="p-2 border">{s.phone}</td>
              <td className="p-2 border">
                <button
                  onClick={() => remove(s.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;