import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="flex justify-between bg-white p-4 shadow">
        <h1 className="text-xl font-bold">Employee Dashboard</h1>

        <button
          onClick={logout}
          className="rounded bg-red-500 px-4 py-2 text-white"
        >
          Logout
        </button>
      </nav>

      <div className="p-6">
        <h2 className="mb-4 text-xl font-bold">
          Welcome, {user?.name}
        </h2>

        <div className="max-w-lg rounded bg-white p-6 shadow">
          <h3 className="mb-4 text-lg font-bold">My Information</h3>

          <p className="mb-3">Name: {user?.name}</p>
          <p className="mb-3">Username: {user?.username}</p>
          <p className="mb-3">Email: {user?.email}</p>
          <p className="mb-3">Role: {user?.role}</p>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;