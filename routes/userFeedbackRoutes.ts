// import express from "express";
// import { getAllUserFeedbacks, submitUserFeedback } from "../controller/feedback.controller.js";
// import { submitUserFeedback, getAllUserFeedbacks } from "../controllers/usersFeedbackController.js";
import express = require("express");
import feedbackController = require("../controller/feedback.controller");
feedbackController.submitUserFeedback
feedbackController.getAllUserFeedbacks


const router = express.Router();
router.post("/submit", feedbackController.submitUserFeedback);  // POST => store feedback
router.get("/all", feedbackController.getAllUserFeedbacks);     // GET => fetch all feedbacks


export  = router;  
