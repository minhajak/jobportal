import { useEffect, useState } from "react";
import { getUserGroups } from "../../../lib/axios/groupInstance";
import type { ApiGroupType } from "../../../lib/types/groupType";

export default function useGroup() {
  const [userGroups, setUserGroups] = useState<ApiGroupType[]>();
  const [recomendedGroups, setRecomendedGroups] = useState<ApiGroupType[]>();
  const [isLoading,setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    const fetchGroups = async () => {
      try {
        setIsLoading(true);
        const { data } = await getUserGroups();
        if (!isMounted) return;
        setUserGroups(data.joinedGroups);
        setRecomendedGroups(data.recommendedGroups);
      } catch (err) {
        console.error("error fetching user groups", err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchGroups();

    return () => {
      isMounted = false;
    };
  }, [getUserGroups]);  return {
    userGroups,
    recomendedGroups,
    isLoading
  };
}
