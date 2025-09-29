import express from "express";
import {
  getUserGroups,
  joinGroup,
  leaveGroup,
  searchGroups,
  getGroupsByCategory,
  getGroupDetails,
  createGroups,
} from "../controllers/group.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = express.Router();

//create group
router.post("/", authMiddleware, createGroups);

// Get user's groups (joined and recommendations)
router.get("/user", authMiddleware, getUserGroups);

// Join a group
router.post("/join/:groupId", authMiddleware, joinGroup);

// Leave a group
router.post("/leave/:groupId", authMiddleware, leaveGroup);

// Search groups
router.get("/search", authMiddleware, searchGroups);

// Get group details
router.get("/details/:groupId", authMiddleware, getGroupDetails);

// Get groups by category
router.get("/category/:category", authMiddleware, getGroupsByCategory);

export default router;
