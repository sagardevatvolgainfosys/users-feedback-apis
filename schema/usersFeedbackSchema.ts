import mongoose = require("mongoose");

interface IFeedback extends mongoose.Document {
  q1_gutHealth: number;
  q2_amrUnderstanding: number;
  q3_foodConfidence: number;
  q4_gameExcitement: number;
  q5_inspiration: number;
  afterSubmissionMessage?: string;
  submittedAt?: Date;

  getResponsesWithDescriptions(): {
    q1_gutHealth: { value: number; description: string };
    q2_amrUnderstanding: { value: number; description: string };
    q3_foodConfidence: { value: number; description: string };
    q4_gameExcitement: { value: number; description: string };
    q5_inspiration: { value: number; description: string };
  };
}

const feedbackSchema = new mongoose.Schema(
  {
    q1_gutHealth: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      descriptionText:
        "How much did you enjoy learning about keeping your gut healthy?",
    },
    q2_amrUnderstanding: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      descriptionText:
        "How well did the game help you understand antimicrobial resistance (AMR)?",
    },
    q3_foodConfidence: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      descriptionText:
        "How confident do you feel about choosing foods that keep your gut happy?",
    },
    q4_gameExcitement: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      descriptionText:
        "How exciting was the gameplay and activities in this level?",
    },
    q5_inspiration: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
      descriptionText:
        "How inspired do you feel to take care of your gut and use antibiotics wisely?",
    },
    afterSubmissionMessage: {
      type: String,
      default:
        "Thanks for sharing your thoughts! 🌟 Stay tuned for more fun learning and adventures ahead!",
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

// Optional: Add a virtual field to fetch question + description together
feedbackSchema.methods.getResponsesWithDescriptions = function () {
  return {
    q1_gutHealth: {
      value: this.q1_gutHealth,
      description: this.schema.paths.q1_gutHealth.options.descriptionText,
    },
    q2_amrUnderstanding: {
      value: this.q2_amrUnderstanding,
      description:
        this.schema.paths.q2_amrUnderstanding.options.descriptionText,
    },
    q3_foodConfidence: {
      value: this.q3_foodConfidence,
      description: this.schema.paths.q3_foodConfidence.options.descriptionText,
    },
    q4_gameExcitement: {
      value: this.q4_gameExcitement,
      description: this.schema.paths.q4_gameExcitement.options.descriptionText,
    },
    q5_inspiration: {
      value: this.q5_inspiration,
      description: this.schema.paths.q5_inspiration.options.descriptionText,
    },
  };
};

const Feedback: mongoose.Model<IFeedback> = mongoose.model<IFeedback>(
  "Feedback",
  feedbackSchema
);
export = Feedback;
