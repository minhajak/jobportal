import React from "react";
import type { JSX } from "react/jsx-runtime";
import { Invitations, ConnectCards } from "../../features/networks";

const GrowPage: React.FC = (): JSX.Element => {
  return (
    <div className="bg-white  w-full md:rounded-t-[5px]">
      <Invitations />
      <ConnectCards />
    </div>
  );
};

export default GrowPage;
