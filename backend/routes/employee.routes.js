const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");

const {
  getDashboard,
  getProfile,
  updateProfile,
} = require("../controllers/employee.controller");

router.use(protect);

router.get("/dashboard", getDashboard);
router.get("/profile", getProfile);
router.put("/profile", updateProfile);

module.exports = router;