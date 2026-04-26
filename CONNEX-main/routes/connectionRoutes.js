const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const { sendRequest, updateStatus } = require("../controllers/connectionController");

router.post("/", protect, sendRequest);
router.put("/:id", protect, updateStatus);

module.exports = router;