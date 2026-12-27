import mongoose from "mongoose";

const interviewProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    questionId: {
      type: String,
      required: true,
      trim: true,
    },
    isPrepared: {
      type: Boolean,
      default: false,
    },
    isBookmarked: {
      type: Boolean,
      default: false,
    },
    note: {
      type: String,
      default: "",
      maxlength: 5000,
    },
  },
  {
    timestamps: true,
  }
);

interviewProgressSchema.index({ user: 1, questionId: 1 }, { unique: true });

export default mongoose.model("InterviewProgress", interviewProgressSchema);
