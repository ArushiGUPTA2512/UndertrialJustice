const express = require("express");

const {
  createRequest,
  getRequests,
  getRequestById,
} = require("../controllers/legalAidController");

const router = express.Router();

router.post("/", createRequest);

router.get("/", getRequests);

router.get("/:id", getRequestById);

module.exports = router;