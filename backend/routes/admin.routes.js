const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");

const {
  getDashboard,
  createEmployee,
  getEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/admin.controller");

router.use(protect);

router.get("/dashboard", getDashboard);

router.post("/employees", createEmployee);
router.get("/employees", getEmployees);
router.get("/employees/:id", getEmployee);
router.put("/employees/:id", updateEmployee);
router.delete("/employees/:id", deleteEmployee);

module.exports = router;