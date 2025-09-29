import type { ApiFollowResponse } from "../types/follow";
import client from "./axios";

export const getFollowing = async () =>
  client.get<ApiFollowResponse>("/follow/following");

export const getFollowers = async () =>
  client.get<ApiFollowResponse>("/follow/followers");

export const follow = async (followingId: string) =>
  client.post("/follow", { followingId });

export const unFollow = async (followingId: string) =>
  client.delete(`/follow/${followingId}`);
