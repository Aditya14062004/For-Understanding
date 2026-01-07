const express = require("express");
const uploads = require("../middleware/uploads");
const { signup, login } = require("../controllers/authController");

const router = express.Router();

router.post("/signup", uploads.single("avatar"), signup);
router.post("/login", login);

module.exports = router;