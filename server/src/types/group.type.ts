import mongoose from "mongoose";

export enum groupCatagoryEnum {
  TECHNOLOGY = "technology",
  DESIGN = "design",
  BUSINESS = "business",
  MARKETING = "marketing",
  STARTUP = "startup",
  LEADERSHIP = "leadership",
  NETWORKING = "networking",
  DEVELOPMENT = "development",
  includes = "includes",
}
export interface IGroup extends Document {
  name: string;
  description: string;
  image: string;
  memberCount: number;
  category: string;
  isPrivate: boolean;
  admin: mongoose.Types.ObjectId;
  members: mongoose.Types.ObjectId[];
  tags?: string[];
  lastActivity: string;
  createdAt: Date;
  updatedAt: Date;
}
