const express = require("express");
const router = express.Router();

const {
  addPrisoner,
  getPrisoners,
  getPrisoner,
  updatePrisoner,
  deletePrisoner,
} = require("../controllers/prisonerController");

const { protect } = require("../middleware/authMiddleware");

// Create
router.post("/", protect, addPrisoner);

// Read All
router.get("/", protect, getPrisoners);

// Read One
router.get("/:id", protect, getPrisoner);

// Update
router.put("/:id", protect, updatePrisoner);

// Delete
router.delete("/:id", protect, deletePrisoner);

module.exports = router;