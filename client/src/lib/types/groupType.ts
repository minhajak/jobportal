export type ApiGroupType = {
  _id: string;
  name: string;
  description: string;
  image?: string;
  memberCount: number;
  category: string;
  isPrivate: boolean;
  admin: {
    _id: string;
    email: string;
  };
  members: string[];
  tags: string[];
  lastActivity: Date | string;
  createdAt: string;
  updatedAt: string;};

export type ApiGroupsType={
    joinedGroups:ApiGroupType[]
    recommendedGroups :ApiGroupType[]
}
