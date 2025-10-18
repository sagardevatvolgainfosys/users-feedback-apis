// import Feedback from "../schema/usersFeedbackSchema.js";
import type { Request, Response } from "express";
import Feedback = require("../schema/usersFeedbackSchema");

// ✅ Controller: Store user feedback
const submitUserFeedback = async (req: Request, res: Response): Promise<void> => {
  try {
    const feedbackData = req.body;
    console.log("Received feedback data:", feedbackData);
    // Create new feedback document
    const newFeedback = new Feedback(feedbackData);
    await newFeedback.save();

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully!",
      feedback: newFeedback,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || "Failed to submit feedback",
    });
  }
};

// ✅ Controller: Fetch all feedback entries
const getAllUserFeedbacks = async (req: Request, res: Response): Promise<void> => {
  try {
    const feedbacks = await  Feedback.find().sort({ submittedAt: -1 }) ;
    //map each feedback to include descriptions
    const feedbacksWithDescriptions = feedbacks.map((fb) => fb.getResponsesWithDescriptions());

    res.status(200).json({
      success: true,
      count: feedbacks.length,
      feedbacks: feedbacksWithDescriptions ,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch feedbacks",
    });
  }
};

export = { submitUserFeedback, getAllUserFeedbacks };