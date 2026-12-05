
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth.routes");
const superAdminRoutes = require("./routes/super-admin.routes");
const adminRoutes = require("./routes/admin.routes");
const employeeRoutes = require("./routes/employee.routes");

dotenv.config();

const app = express();

app.use(cors({
  origin: "https://employee-management-1-kf5b.onrender.com/",
}));
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("Employee Management API is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/superadmin", superAdminRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/employee", employeeRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
