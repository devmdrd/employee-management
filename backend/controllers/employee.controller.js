
const User = require("../models/User");

exports.getDashboard = async (req, res) => {
  try {
    res.json({
      message: "Welcome to Employee Dashboard",
      employee: req.user.name,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const employee = await User.findById(req.user._id)
      .select("-password");

    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const employee = await User.findByIdAndUpdate(
      req.user._id,
      {
        name,
        email,
        phone,
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    res.json({
      message: "Profile updated successfully",
      employee,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
