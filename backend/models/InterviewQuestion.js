import mongoose from "mongoose";

const quizSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    options: { type: [String], default: [] },
    correctIndex: { type: Number, default: 0 },
    explanation: { type: String, default: "" },
  },
  { _id: false }
);

const visualStepSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    detail: { type: String, default: "" },
  },
  { _id: false }
);

const visualExplanationSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    steps: { type: [visualStepSchema], default: [] },
    diagram: { type: String, default: "" },
  },
  { _id: false }
);

const interviewQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },
    answer: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    roadmapId: {
      type: String,
      trim: true,
      default: "",
    },
    subtopic: {
      type: String,
      trim: true,
      default: "",
    },
    simpleExplanation: { type: String, default: "" },
    gujaratiExplanation: { type: String, default: "" },
    realLifeExample: { type: String, default: "" },
    practicalExample: { type: String, default: "" },
    visualExplanation: { type: visualExplanationSchema, default: undefined },
    howItWorks: { type: [String], default: [] },
    interviewAnswer: { type: String, default: "" },
    followUpQuestions: { type: [String], default: [] },
    commonMistakes: { type: [String], default: [] },
    practiceTasks: { type: [String], default: [] },
    quiz: { type: quizSchema, default: undefined },
    isStructured: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

interviewQuestionSchema.index({ roadmapId: 1, difficulty: 1 });
interviewQuestionSchema.index({ category: 1, difficulty: 1 });
interviewQuestionSchema.index({ question: "text", answer: "text", subtopic: "text" });

export default mongoose.model("InterviewQuestion", interviewQuestionSchema);
