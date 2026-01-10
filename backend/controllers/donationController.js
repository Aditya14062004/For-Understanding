const Donation = require("../models/Donation");

exports.addDonation = async (req, res) => {
  try {
    const { name, quantity, weight } = req.body;

    // Basic validation
    if (!name || !quantity || !weight) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    let avatarData;

    // If image uploaded
    if (req.file) {
      avatarData = {
        url: req.file.path,
        publicId: req.file.filename,
      };
    }

    const donation = await Donation.create({
      name,
      quantity,
      weight,
      avatar: avatarData,
      createdBy: req.user.id, // 🔐 logged-in user
    });

    res.status(201).json({
      message: "Donation added successfully",
      donation,
    });

  } catch (error) {
    console.error("Add Donation Error:", error);
    res.status(500).json({
      message: "Server error while adding donation",
    });
  }
};