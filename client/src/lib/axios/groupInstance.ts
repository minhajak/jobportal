import type { ApiGroupsType } from "../types/groupType";
import client from "./axios";



export const getUserGroups = () => client.get<ApiGroupsType>("/groups/user");
