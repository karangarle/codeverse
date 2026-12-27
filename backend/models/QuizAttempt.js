import mongoose from "mongoose";

const quizAttemptSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    topicId: {
      type: String,
      default: "all",
    },
    difficulty: {
      type: String,
      enum: ["all", "easy", "medium", "hard"],
      default: "all",
    },
    score: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
    durationSeconds: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

quizAttemptSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("QuizAttempt", quizAttemptSchema);
