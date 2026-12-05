
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function SuperAdminDashboard() {
  const [admins, setAdmins] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const fetchAdmins = async () => {
    try {
      const res = await api.get("/superadmin/admins");
      console.log(res)
      setAdmins(res.data);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load admins");
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editId) {
        const data = { ...formData };

        if (!data.password) {
          delete data.password;
        }

        await api.put(`/superadmin/admins/${editId}`, data);
      } else {
        await api.post("/superadmin/admins", formData);
      }

      setShowModal(false);
      setEditId(null);
      setFormData({ name: "", username: "", email: "", password: "" });
      fetchAdmins();
    } catch (error) {
      setError(error.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (admin) => {
    setEditId(admin._id);
    setFormData({
      name: admin.name,
      username: admin.username,
      email: admin.email,
      password: "",
    });
    setShowModal(true);
    setError("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this admin?")) return;

    try {
      await api.delete(`/superadmin/admins/${id}`);
      fetchAdmins();
    } catch (error) {
      setError(error.response?.data?.message || "Delete failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const openCreateModal = () => {
    setEditId(null);
    setFormData({ name: "", username: "", email: "", password: "" });
    setError("");
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Super Admin Dashboard</h1>

          <div className="flex gap-3">
            <button
              onClick={openCreateModal}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Create Admin
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        <div className="bg-white p-5 rounded shadow overflow-x-auto">
          <h2 className="text-xl font-bold mb-4">
            Admin List ({admins.length})
          </h2>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-3">Name</th>
                <th className="p-3">Username</th>
                <th className="p-3">Email</th>
                <th className="p-3">Created At</th>
                <th className="p-3">Updated At</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {admins.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-4 text-center">
                    No admins found
                  </td>
                </tr>
              ) : (
                admins.map((admin) => (
                  <tr key={admin._id} className="border-b">
                    <td className="p-3">{admin.name}</td>
                    <td className="p-3">{admin.username}</td>
                    <td className="p-3">{admin.email}</td>
                    <td className="p-3">
                      {admin.createdAt
                        ? new Date(admin.createdAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="p-3">
                      {admin.updatedAt
                        ? new Date(admin.updatedAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(admin)}
                          className="bg-yellow-500 text-white px-3 py-1 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(admin._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
            <form
              onSubmit={handleSubmit}
              className="bg-white p-6 rounded-lg w-full max-w-md space-y-4"
            >
              <h2 className="text-xl font-bold">
                {editId ? "Edit Admin" : "Create Admin"}
              </h2>

              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full border p-2 rounded"
                required
              />

              <input
                type="text"
                placeholder="Username"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                className="w-full border p-2 rounded"
                required
              />

              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full border p-2 rounded"
                required
              />

              <input
                type="password"
                placeholder={editId ? "New Password (optional)" : "Password"}
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="w-full border p-2 rounded"
                required={!editId}
              />

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="border px-4 py-2 rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  {editId ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default SuperAdminDashboard;
