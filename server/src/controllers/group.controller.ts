import { Request, Response } from "express";
import Group from "../models/group.model";
import mongoose from "mongoose";
import { groupCatagoryEnum } from "../types/group.type";

export const createGroups = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const { name, description, imageUrl, category, isPrivate, tags } = req.body;

    // Basic validation
    if (!name || !description) {
      res.status(400).json({ message: "Name and description are required" });
      return;
    }
    const normalizedCategory = typeof category === "string" ? category.toLowerCase() : category;

    //Group.create automatically saves the document
    const group = await Group.create({
      name,
      description,
      image: imageUrl,
      category:normalizedCategory,
      isPrivate,
      admin: userId,
      members:[userId],
      tags,
    });

    // Respond with created group
    res.status(201).json({
      message: "Group created successfully",
      group,
    });
  } catch (error) {
    console.error("Error creating groups:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get user's groups (joined and recommendations)
export const getUserGroups = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.userId;

    // Validate userId
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      res.status(400).json({ message: "Invalid user ID" });
      return;
    }

    const userObjectId = new mongoose.Types.ObjectId(userId);

    // Get groups user has joined
    const joinedGroups = await Group.find({
      members: userObjectId,
    })
      .populate("admin", "name email")
      .lean();

    // Get recommended groups (groups user hasn't joined)
    const recommendedGroups = await Group.find({
      members: { $ne: userObjectId },
    })
      .populate("admin", "name email")
      .lean();

    // Add isJoined flag and format response
    const formattedJoinedGroups = joinedGroups.map((group) => ({
      ...group,
      isJoined: true,
      admin: group.admin || { name: "Unknown", email: "" },
    }));

    const formattedRecommendedGroups = recommendedGroups.map((group) => ({
      ...group,
      isJoined: false,
      admin: group.admin || { name: "Unknown", email: "" },
    }));

    res.json({
      joinedGroups: formattedJoinedGroups,
      recommendedGroups: formattedRecommendedGroups,
      totalJoined: formattedJoinedGroups.length,
      totalRecommended: formattedRecommendedGroups.length,
    });
  } catch (error) {
    console.error("Error fetching user groups:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Join a group
export const joinGroup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { groupId } = req.params;
    const userId = req.user?.userId;

    console.log("Join group request:", { groupId, userId });

    // Validate IDs
    if (
      !userId ||
      !mongoose.Types.ObjectId.isValid(groupId) ||
      !mongoose.Types.ObjectId.isValid(userId)
    ) {
      res.status(400).json({ message: "Invalid group ID or user ID" });
      return;
    }

    const userObjectId = new mongoose.Types.ObjectId(userId);
    const groupObjectId = new mongoose.Types.ObjectId(groupId);

    // Find the group
    const group = await Group.findById(groupObjectId);
    if (!group) {
      res.status(404).json({ message: "Group not found" });
      return;
    }

    // Check if user is already a member
    if (group.members.includes(userObjectId)) {
      res
        .status(400)
        .json({ message: "User is already a member of this group" });
      return;
    }

    // Add user to group members
    group.members.push(userObjectId);
    group.lastActivity = "New member joined";
    await group.save();

    console.log("User successfully joined group:", {
      groupId,
      userId,
      newMemberCount: group.memberCount,
    });

    res.json({
      message: "Successfully joined group",
      group: {
        ...group.toObject(),
        isJoined: true,
      },
    });
  } catch (error) {
    console.error("Error joining group:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Leave a group
export const leaveGroup = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { groupId } = req.params;
    const userId = req.user?.userId;

    console.log("Leave group request:", { groupId, userId });

    // Validate IDs
    if (
      !userId ||
      !mongoose.Types.ObjectId.isValid(groupId) ||
      !mongoose.Types.ObjectId.isValid(userId)
    ) {
      res.status(400).json({ message: "Invalid group ID or user ID" });
      return;
    }

    const userObjectId = new mongoose.Types.ObjectId(userId);
    const groupObjectId = new mongoose.Types.ObjectId(groupId);

    // Find the group
    const group = await Group.findById(groupObjectId);
    if (!group) {
      res.status(404).json({ message: "Group not found" });
      return;
    }

    // Check if user is a member
    if (!group.members.includes(userObjectId)) {
      res.status(400).json({ message: "User is not a member of this group" });
      return;
    }

    // Remove user from group members
    group.members = group.members.filter(
      (memberId) => !memberId.equals(userObjectId)
    );
    group.lastActivity = "Member left";
    await group.save();

    console.log("User successfully left group:", {
      groupId,
      userId,
      newMemberCount: group.memberCount,
    });

    res.json({
      message: "Successfully left group",
      group: {
        ...group.toObject(),
        isJoined: false,
      },
    });
  } catch (error) {
    console.error("Error leaving group:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Search groups
export const searchGroups = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.userId;
    const { query } = req.query;

    if (!userId) {
      res.status(401).json({ error: "unauthorised" });
      return;
    }
    if (!query) {
      res.status(400).json({ message: "Search query is required" });
      return;
    }

    const userObjectId = userId ? new mongoose.Types.ObjectId(userId) : null;

    // Search groups by name, description, category, or tags
    const searchRegex = new RegExp(query as string, "i");
    const groups = await Group.find({
      $or: [
        { name: searchRegex },
        { description: searchRegex },
        { category: searchRegex },
        { tags: { $in: [searchRegex] } },
      ],
    })
      .populate("admin", "name email")
      .lean();

    // Add isJoined flag if userId provided
    const formattedGroups = groups.map((group) => ({
      ...group,
      isJoined: userObjectId
        ? group.members.some((memberId) => memberId.equals(userObjectId))
        : false,
      admin: group.admin || { name: "Unknown", email: "" },
    }));

    res.json({
      groups: formattedGroups,
      total: formattedGroups.length,
    });
  } catch (error) {
    console.error("Error searching groups:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get groups by category
export const getGroupsByCategory = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { category } = req.params;
    const { userId } = req.query;

    const userObjectId = userId
      ? new mongoose.Types.ObjectId(userId as string)
      : null;

    const groups = await Group.find({ category })
      .populate("admin", "name email")
      .lean();

    // Add isJoined flag if userId provided
    const formattedGroups = groups.map((group) => ({
      ...group,
      isJoined: userObjectId
        ? group.members.some((memberId) => memberId.equals(userObjectId))
        : false,
      admin: group.admin || { name: "Unknown", email: "" },
    }));

    res.json({
      groups: formattedGroups,
      total: formattedGroups.length,
      category,
    });
  } catch (error) {
    console.error("Error fetching groups by category:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get group details
export const getGroupDetails = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { groupId } = req.params;
    const { userId } = req.query;

    if (!mongoose.Types.ObjectId.isValid(groupId)) {
      res.status(400).json({ message: "Invalid group ID" });
      return;
    }

    const userObjectId = userId
      ? new mongoose.Types.ObjectId(userId as string)
      : null;

    const group = await Group.findById(groupId)
      .populate("admin", "name email")
      .populate("members", "name email")
      .lean();

    if (!group) {
      res.status(404).json({ message: "Group not found" });
      return;
    }

    const formattedGroup = {
      ...group,
      isJoined: userObjectId
        ? group.members.some((member: any) => member._id.equals(userObjectId))
        : false,
      admin: group.admin || { name: "Unknown", email: "" },
    };

    res.json({ group: formattedGroup });
  } catch (error) {
    console.error("Error fetching group details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
