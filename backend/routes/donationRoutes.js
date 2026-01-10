const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploads");
const { addDonation } = require("../controllers/donationController");

router.post("/add", protect, upload.single("avatar"), addDonation);

module.exports = router;