import client from "./axios";

interface SearchParams {
  q?: string;
  industry?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export const searchProfiles = (params: SearchParams) => {
  return client.get(`/search`, { params });
};