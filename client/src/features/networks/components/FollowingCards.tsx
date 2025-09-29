import useFollowing from "../hooks/useFollowing";
import { FollowerCard } from "./FollowersCards";
import Loader from "./Loader";

const FollowingCards = () => {
  const {
    isLoading,
    profiles,
    pagination,
    handleFollowBack,
    handleUnfollowFollower,
  } = useFollowing();

  if (isLoading) return <Loader />;

  return (
    <div className="pt-1 ">
      <span className="text-[12px] pl-3 pt-3 font-[300] text-slate-500">
        you are following {pagination?.totalProfiles} peoples
      </span>

      {pagination?.totalProfiles === 0 ? (
        <span className="text-center pt-15 flex items-center justify-center text-[14px]">
          you have not followed anyone yet...
        </span>
      ) : (
        <div className="mt-2 border-t">
          {profiles?.map((profile, index) => (
            <FollowerCard
              handleFollowBack={handleFollowBack}
              handleUnFollow={handleUnfollowFollower}
              profile={profile}
              key={index}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FollowingCards;
