import { body, param } from "express-validator";

const resources = [
  "revisions",
  "interviews",
  "git-commands",
  "pdfs",
  "videos",
];

export const moduleResourceParamValidation = [
  param("resource")
    .isIn(resources)
    .withMessage("Invalid resource type"),
];

export const moduleResourceIdValidation = [
  ...moduleResourceParamValidation,
  param("id")
    .isMongoId()
    .withMessage("Resource id must be valid"),
];

export const moduleResourceBodyValidation = [
  body("title")
    .if(param("resource").isIn(["revisions", "pdfs", "videos"]))
    .notEmpty()
    .withMessage("Title is required"),
  body("category")
    .if(param("resource").isIn(["revisions", "interviews", "git-commands", "pdfs"]))
    .notEmpty()
    .withMessage("Category is required"),
  body("content")
    .if(param("resource").equals("revisions"))
    .notEmpty()
    .withMessage("Content is required"),
  body("keyPoints")
    .optional()
    .isArray()
    .withMessage("Key points must be an array"),
  body("question")
    .if(param("resource").equals("interviews"))
    .notEmpty()
    .withMessage("Question is required"),
  body("answer")
    .if(param("resource").equals("interviews"))
    .notEmpty()
    .withMessage("Answer is required"),
  body("difficulty")
    .optional()
    .isIn(["easy", "medium", "hard"])
    .withMessage("Invalid difficulty"),
  body("roadmapId").optional().isString(),
  body("subtopic").optional().isString(),
  body("simpleExplanation").optional().isString(),
  body("gujaratiExplanation").optional().isString(),
  body("realLifeExample").optional().isString(),
  body("interviewAnswer").optional().isString(),
  body("practicalExample").optional().isString(),
  body("visualExplanation").optional().isObject(),
  body("howItWorks").optional().isArray(),
  body("followUpQuestions").optional().isArray(),
  body("commonMistakes").optional().isArray(),
  body("practiceTasks").optional().isArray(),
  body("isStructured").optional().isBoolean(),
  body("command")
    .if(param("resource").equals("git-commands"))
    .notEmpty()
    .withMessage("Command is required"),
  body("description")
    .if(param("resource").isIn(["git-commands", "pdfs"]))
    .notEmpty()
    .withMessage("Description is required"),
  body("pdfUrl")
    .if(param("resource").equals("pdfs"))
    .isURL()
    .withMessage("PDF URL must be valid"),
  body("videoId")
    .if(param("resource").equals("videos"))
    .notEmpty()
    .withMessage("Video id is required"),
  body("playlistName")
    .if(param("resource").equals("videos"))
    .notEmpty()
    .withMessage("Playlist name is required"),
  body("order")
    .optional()
    .isNumeric()
    .withMessage("Order must be a number"),
];

export const quizAttemptValidation = [
  body("score").isInt({ min: 0 }).withMessage("Score must be a non-negative integer"),
  body("total").isInt({ min: 1 }).withMessage("Total must be at least 1"),
  body("topicId").optional().isString(),
  body("difficulty").optional().isIn(["all", "easy", "medium", "hard"]),
  body("durationSeconds").optional().isInt({ min: 0 }),
];
