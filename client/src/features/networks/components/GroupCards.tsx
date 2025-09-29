import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import type { ApiGroupType } from "../../../lib/types/groupType";
import useGroup from "../hooks/useGroup";
import Loader from "./Loader";
import GroupsMore from "./GroupsMore";

const GroupCards = () => {
  const { userGroups, isLoading } = useGroup();
  if (isLoading) {
    return <Loader />;
  }
  return (
    <div>
      <div className="bg-white">
        {userGroups?.map((group) => (
          <GroupCard group={group} key={group._id} />
        ))}
      </div>
    </div>
  );
};

export default GroupCards;


//groupcard

export function GroupCard({ group }: { group: ApiGroupType }) {
  return (
    <div className="flex flex-row items-center justify-between px-5 border-b cursor-pointer">
      <div className="flex flex-row  items-center h-15 gap-2">
        <div>
          <Avatar>
            <AvatarImage
              className="size-13 object-cover rounded-[5px]"
              src={group.image}
            />
          </Avatar>
        </div>
        <div className="flex flex-col">
          <span className="text-[14px] font-[500] text-[#000] hover:underline">
            {group.name}
          </span>
          <span className="text-[11px] font-[200] text-slate-500">
            {group.memberCount} members
          </span>
        </div>
      </div>
      <div>
       <GroupsMore/>
      </div>
    </div>
  );
}
