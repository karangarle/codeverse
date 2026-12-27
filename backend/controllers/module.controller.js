import Revision from "../models/Revision.js";
import InterviewQuestion from "../models/InterviewQuestion.js";
import InterviewProgress from "../models/InterviewProgress.js";
import QuizAttempt from "../models/QuizAttempt.js";
import GitCommand from "../models/GitCommand.js";
import ResourcePdf from "../models/ResourcePdf.js";
import YoutubeVideo from "../models/YoutubeVideo.js";
import User from "../models/User.js";
import Course from "../models/Course.js";
import Progress from "../models/Progress.js";
import ApiResponse from "../utils/ApiResponse.js";

const runListQuery = async (Model, req, searchFields = []) => {
  const { page, limit, search, category, difficulty, roadmapId, subject } = req.query;
  const filter = {};

  if (category && category !== "All") filter.category = category;
  if (difficulty && difficulty !== "all") filter.difficulty = difficulty;
  if (roadmapId) filter.roadmapId = roadmapId;
  if (subject && subject !== "All") filter.subject = subject;

  if (search && searchFields.length > 0) {
    const escaped = String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");
    filter.$or = searchFields.map((field) => ({ [field]: regex }));
  }

  // If no explicit pagination params are sent, return the full array (backward-compatible)
  if (!page && !limit) {
    return { items: await Model.find(filter).lean(), meta: null };
  }

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(100, Math.max(1, Number(limit) || 20));
  const [items, total] = await Promise.all([
    Model.find(filter)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .lean(),
    Model.countDocuments(filter),
  ]);

  return {
    items,
    meta: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
    },
  };
};

export const getRevisions = async (req, res, next) => {
  try {
    const { items, meta } = await runListQuery(Revision, req, ["title", "category", "content"]);
    const payload = meta ? { items, meta } : items;
    return res.status(200).json(new ApiResponse(200, "Revisions retrieved successfully", payload));
  } catch (error) {
    next(error);
  }
};

export const getInterviewQuestions = async (req, res, next) => {
  try {
    const { items, meta } = await runListQuery(InterviewQuestion, req, [
      "question",
      "answer",
      "category",
      "subtopic",
    ]);
    const payload = meta ? { items, meta } : items;
    return res
      .status(200)
      .json(new ApiResponse(200, "Interview questions retrieved successfully", payload));
  } catch (error) {
    next(error);
  }
};

export const getGitCommands = async (req, res, next) => {
  try {
    const { items, meta } = await runListQuery(GitCommand, req, [
      "command",
      "description",
      "category",
    ]);
    const payload = meta ? { items, meta } : items;
    return res
      .status(200)
      .json(new ApiResponse(200, "Git commands retrieved successfully", payload));
  } catch (error) {
    next(error);
  }
};

export const getResourcePdfs = async (req, res, next) => {
  try {
    const { items, meta } = await runListQuery(ResourcePdf, req, [
      "title",
      "description",
      "category",
    ]);
    const payload = meta ? { items, meta } : items;
    return res
      .status(200)
      .json(new ApiResponse(200, "PDF resources retrieved successfully", payload));
  } catch (error) {
    next(error);
  }
};

export const getYoutubeVideos = async (req, res, next) => {
  try {
    const { items, meta } = await runListQuery(YoutubeVideo, req, [
      "title",
      "playlistName",
      "channelName",
      "subject",
    ]);
    const payload = meta ? { items, meta } : items;
    return res
      .status(200)
      .json(new ApiResponse(200, "YouTube videos retrieved successfully", payload));
  } catch (error) {
    next(error);
  }
};

// ─── Per-user Interview Progress, Bookmarks & Notes ───────────────────────────
export const getInterviewProgress = async (req, res, next) => {
  try {
    const records = await InterviewProgress.find({ user: req.user._id }).lean();
    return res
      .status(200)
      .json(new ApiResponse(200, "Interview progress retrieved", records));
  } catch (error) {
    next(error);
  }
};

export const upsertInterviewProgress = async (req, res, next) => {
  try {
    const { questionId } = req.params;
    const update = {};
    if (typeof req.body.isPrepared === "boolean") update.isPrepared = req.body.isPrepared;
    if (typeof req.body.isBookmarked === "boolean") update.isBookmarked = req.body.isBookmarked;
    if (typeof req.body.note === "string") update.note = req.body.note.slice(0, 5000);

    const record = await InterviewProgress.findOneAndUpdate(
      { user: req.user._id, questionId },
      { $set: update },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return res
      .status(200)
      .json(new ApiResponse(200, "Interview progress updated", record));
  } catch (error) {
    next(error);
  }
};

// ─── Per-user Quiz Attempt History ────────────────────────────────────────────
export const getQuizAttempts = async (req, res, next) => {
  try {
    const attempts = await QuizAttempt.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    return res
      .status(200)
      .json(new ApiResponse(200, "Quiz attempts retrieved", attempts));
  } catch (error) {
    next(error);
  }
};

export const createQuizAttempt = async (req, res, next) => {
  try {
    const { topicId = "all", difficulty = "all", score, total, durationSeconds = 0 } = req.body;
    const attempt = await QuizAttempt.create({
      user: req.user._id,
      topicId,
      difficulty,
      score: Math.max(0, Number(score) || 0),
      total: Math.max(1, Number(total) || 1),
      durationSeconds: Math.max(0, Number(durationSeconds) || 0),
    });
    return res
      .status(201)
      .json(new ApiResponse(201, "Quiz attempt recorded", attempt));
  } catch (error) {
    next(error);
  }
};

export const getAdminAnalytics = async (req, res, next) => {
  try {
    const [totalUsers, totalCourses, totalCompletions, totalQuizAttempts, completionsByCourse] =
      await Promise.all([
        User.countDocuments({}),
        Course.countDocuments({}),
        Progress.countDocuments({ isCompleted: true }),
        QuizAttempt.countDocuments({}),
        Progress.aggregate([
          { $match: { isCompleted: true } },
          { $group: { _id: "$course", count: { $sum: 1 } } },
          {
            $lookup: {
              from: "courses",
              localField: "_id",
              foreignField: "_id",
              as: "courseDetails",
            },
          },
          { $unwind: "$courseDetails" },
          { $project: { title: "$courseDetails.title", count: 1 } },
        ]),
      ]);

    return res.status(200).json(
      new ApiResponse(200, "Admin analytics retrieved successfully", {
        totalUsers,
        totalCourses,
        totalCompletions,
        totalQuizAttempts,
        completionsByCourse,
      })
    );
  } catch (error) {
    next(error);
  }
};

const resourceModels = {
  revisions: Revision,
  interviews: InterviewQuestion,
  "git-commands": GitCommand,
  pdfs: ResourcePdf,
  videos: YoutubeVideo,
};

const getResourceModel = (resource) => resourceModels[resource];

export const createModuleResource = async (req, res, next) => {
  try {
    const Model = getResourceModel(req.params.resource);
    if (!Model) {
      return res.status(404).json(new ApiResponse(404, "Resource type not found"));
    }

    const item = await Model.create(req.body);
    return res.status(201).json(new ApiResponse(201, "Resource created successfully", item));
  } catch (error) {
    next(error);
  }
};

export const updateModuleResource = async (req, res, next) => {
  try {
    const Model = getResourceModel(req.params.resource);
    if (!Model) {
      return res.status(404).json(new ApiResponse(404, "Resource type not found"));
    }

    const item = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json(new ApiResponse(404, "Resource not found"));
    }

    return res.status(200).json(new ApiResponse(200, "Resource updated successfully", item));
  } catch (error) {
    next(error);
  }
};

export const deleteModuleResource = async (req, res, next) => {
  try {
    const Model = getResourceModel(req.params.resource);
    if (!Model) {
      return res.status(404).json(new ApiResponse(404, "Resource type not found"));
    }

    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json(new ApiResponse(404, "Resource not found"));
    }

    return res.status(200).json(new ApiResponse(200, "Resource deleted successfully", item));
  } catch (error) {
    next(error);
  }
};
