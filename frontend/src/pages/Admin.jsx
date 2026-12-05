
import { useEffect, useState } from "react";
import api from "../api";

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const getEmployees = async () => {
    try {
      const res = await api.get("/admin/employees");
      setEmployees(res.data.employees);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      username: "",
      email: "",
      password: "",
    });
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        const data = { ...formData };

        if (!data.password) {
          delete data.password;
        }

        await api.put(`/admin/employees/${editId}`, data);
      } else {
        await api.post("/admin/employees", formData);
      }

      resetForm();
      getEmployees();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (employee) => {
    setFormData({
      name: employee.name,
      username: employee.username,
      email: employee.email,
      password: "",
    });

    setEditId(employee._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await api.delete(`/admin/employees/${id}`);
      getEmployees();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="flex justify-between bg-white p-4 shadow">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>

        <button
          onClick={logout}
          className="rounded bg-red-500 px-4 py-2 text-white"
        >
          Logout
        </button>
      </nav>

      <div className="p-6">
        <div className="mb-5 flex justify-between">
          <h2 className="text-xl font-semibold">Employees</h2>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="rounded bg-blue-600 px-4 py-2 text-white"
          >
            Add Employee
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-6 rounded bg-white p-5 shadow"
          >
            <h3 className="mb-4 font-semibold">
              {editId ? "Edit Employee" : "Add Employee"}
            </h3>

            <div className="grid gap-3 md:grid-cols-2">
              <input
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="rounded border p-2"
              />

              <input
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
                className="rounded border p-2"
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="rounded border p-2"
              />

              <input
                name="password"
                type="password"
                placeholder={editId ? "New Password (optional)" : "Password"}
                value={formData.password}
                onChange={handleChange}
                required={!editId}
                className="rounded border p-2"
              />
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="submit"
                className="rounded bg-green-600 px-4 py-2 text-white"
              >
                {editId ? "Update" : "Create"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="rounded bg-gray-400 px-4 py-2 text-white"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto rounded bg-white shadow">
          <table className="w-full text-left">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Username</th>
                <th className="p-3">Email</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((employee) => (
                <tr key={employee._id} className="border-t">
                  <td className="p-3">{employee.name}</td>
                  <td className="p-3">{employee.username}</td>
                  <td className="p-3">{employee.email}</td>
                  <td className="flex gap-2 p-3">
                    <button
                      onClick={() => handleEdit(employee)}
                      className="rounded bg-yellow-500 px-3 py-1 text-white"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(employee._id)}
                      className="rounded bg-red-500 px-3 py-1 text-white"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {employees.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-5 text-center text-gray-500">
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
