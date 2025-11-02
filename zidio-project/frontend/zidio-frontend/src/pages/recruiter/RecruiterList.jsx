import React, { useEffect, useState } from "react";
import { getRecruiters, deleteRecruiter } from "../../services/recruiterService";
import { toast } from "react-toastify";

const RecruiterList = () => {
  const [recruiters, setRecruiters] = useState([]);

  const load = async () => {
    const res = await getRecruiters();
    setRecruiters(res.data);
  };

  const remove = async (id) => {
    if (window.confirm("Delete this recruiter?")) {
      await deleteRecruiter(id);
      toast.success("Deleted successfully");
      load();
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Recruiter List</h1>
      <table className="min-w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Company</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {recruiters.map((r) => (
            <tr key={r.id}>
              <td className="p-2 border">{r.name}</td>
              <td className="p-2 border">{r.email}</td>
              <td className="p-2 border">{r.companyName}</td>
              <td className="p-2 border">
                <button
                  onClick={() => remove(r.id)}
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

export default RecruiterList;