const express = require("express");
const router = express.Router();

const { getUserProfile } = require("../controllers/userProfileController");

// GET USER PROFILE
router.get("/", getUserProfile);

module.exports = router;