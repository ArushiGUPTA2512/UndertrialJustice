const LegalAidRequest = require("../models/LegalAidRequest");

const createRequest = async (req, res) => {
  try {
    const {
      prisoner,
      requestType,
      priority,
      description,
    } = req.body;

    if (
      !prisoner ||
      !requestType ||
      !description
    ) {
      return res.status(400).json({
        message:
          "Prisoner, request type and description are required.",
      });
    }

    const request =
      await LegalAidRequest.create({
        prisoner,
        requestType,
        priority: priority || "Medium",
        description,
        status: "Pending",
      });

    const populatedRequest =
      await LegalAidRequest.findById(
        request._id
      ).populate(
        "prisoner",
        "name prisonerId caseNumber FIRNumber courtName bailStatus"
      );

    res.status(201).json({
      message:
        "Legal aid request created successfully.",
      data: populatedRequest,
    });
  } catch (error) {
    console.error(
      "Create legal aid request:",
      error
    );

    res.status(500).json({
      message:
        "Unable to create legal aid request.",
    });
  }
};

const getRequests = async (req, res) => {
  try {
    const requests =
      await LegalAidRequest.find()
        .populate(
          "prisoner",
          "name prisonerId caseNumber FIRNumber courtName bailStatus"
        )
        .populate(
          "lawyer",
          "name email"
        )
        .sort({
          createdAt: -1,
        });

    res.status(200).json({
      data: requests,
    });
  } catch (error) {
    console.error(
      "Get legal aid requests:",
      error
    );

    res.status(500).json({
      message:
        "Unable to load legal aid requests.",
    });
  }
};

const getRequestById = async (req, res) => {
  try {
    const request =
      await LegalAidRequest.findById(
        req.params.id
      )
        .populate(
          "prisoner",
          "name prisonerId caseNumber FIRNumber courtName bailStatus"
        )
        .populate(
          "lawyer",
          "name email"
        );

    if (!request) {
      return res.status(404).json({
        message:
          "Legal aid request not found.",
      });
    }

    res.status(200).json({
      data: request,
    });
  } catch (error) {
    console.error(
      "Get legal aid request:",
      error
    );

    res.status(500).json({
      message:
        "Unable to load legal aid request.",
    });
  }
};

module.exports = {
  createRequest,
  getRequests,
  getRequestById,
};