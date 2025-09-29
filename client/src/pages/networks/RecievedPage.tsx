import React from "react";

import { InvitationCards, useInvitations } from "../../features/networks";
import Loader from "../../features/networks/components/Loader";

const RecievedPage = React.memo(function RecievedPage() {
  const { invites, handleRemoveInvitation, loading } = useInvitations();
  if (loading) {
    return <Loader />;
  }
  return (
    <div>
      {invites.length === 0 ? (
        <p className="text-center text-gray-500 text-sm py-4">
          No invites found.
        </p>
      ) : (
        <div>
          <InvitationCards
            handleRemoveInvitation={handleRemoveInvitation}
            invites={invites}
            className="pt-0 bg-white"
          />
        </div>
      )}
    </div>
  );
});

export default RecievedPage;
