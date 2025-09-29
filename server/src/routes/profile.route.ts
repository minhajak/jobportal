import express from "express";
import {
  updateProfile,
  getProfile,
  deleteProfile,
  uploadResume,
  getUserResume,
  getResumeFile,
  deleteResume,
  addUserLinks,
  getUserLinks,
  deleteUserLink,
  editUserLink,
  addOrUpdateExperience,
  addOrUpdateEducation,
  getExperiencesByUser,
  deleteExperience,
  getEducationByUser,
  deleteEducation,
  getCurrentUserProfile,
} from "../controllers/profile.controller";
import { imageUpload, pdfUpload } from "../middlewares/cloudinary.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = express.Router();

// Add/Update user profile
router.post("/", authMiddleware, imageUpload.single("image"), updateProfile);

// Get profile of a user
router.get("/:userId", getProfile);

router.get("/", authMiddleware, getCurrentUserProfile);

// Delete entire profile of a user ( Profile, Education, Experience , Resumes and links )
router.delete("/", authMiddleware, deleteProfile);

// Upload Resume
router.post(
  "/resume",
  authMiddleware,
  pdfUpload.single("resume"),
  uploadResume
);

// get resume
router.get("/resume/:userId", getUserResume);

// fetch resume
router.get("/resume/file/:resId", getResumeFile);

router.delete("/resume/:resId", deleteResume);

// add link
router.post("/links", authMiddleware, addUserLinks);

router.get("/links/:userId", getUserLinks);

router.delete("/links/:linkId", authMiddleware, deleteUserLink);

router.put("/links/:linkId", authMiddleware, editUserLink);

// User Education Operations
router.get("/education/:userId", getEducationByUser);

router.delete("/education/:eduId", authMiddleware, deleteEducation);

router.post("/education", authMiddleware, addOrUpdateEducation);

// User Experience Operations
router.get("/experience/:userId", getExperiencesByUser);

router.delete("/experience/:expId", authMiddleware, deleteExperience);

router.post("/experience", authMiddleware, addOrUpdateExperience);

export default router;
