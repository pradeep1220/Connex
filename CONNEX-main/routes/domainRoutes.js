const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const { createDomain, getDomains } = require("../controllers/domainController");

router.post("/", protect, createDomain);
router.get("/", getDomains);

module.exports = router;