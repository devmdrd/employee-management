const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");

const {
  createAdmin,
  getAdmins,
  getAdmin,
  updateAdmin,
  deleteAdmin,
} = require("../controllers/super-admin.controller");

router.use(protect);

router.post("/admins", createAdmin);
router.get("/admins", getAdmins);
router.get("/admins/:id", getAdmin);
router.put("/admins/:id", updateAdmin);
router.delete("/admins/:id", deleteAdmin);

module.exports = router;