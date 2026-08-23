const Prisoner = require("../models/Prisoner");

// Add Prisoner
const addPrisoner = async (req, res) => {
  try {
    const prisoner = await Prisoner.create(req.body);
    res.status(201).json(prisoner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Prisoners
const getPrisoners = async (req, res) => {
  try {
    const prisoners = await Prisoner.find();
    res.json(prisoners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Prisoner By ID
const getPrisoner = async (req, res) => {
  try {
    const prisoner = await Prisoner.findById(req.params.id);

    if (!prisoner) {
      return res.status(404).json({ message: "Prisoner not found" });
    }

    res.json(prisoner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Prisoner
const updatePrisoner = async (req, res) => {
  try {
    const prisoner = await Prisoner.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(prisoner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Prisoner
const deletePrisoner = async (req, res) => {
  try {
    await Prisoner.findByIdAndDelete(req.params.id);

    res.json({
      message: "Prisoner deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addPrisoner,
  getPrisoners,
  getPrisoner,
  updatePrisoner,
  deletePrisoner,
};