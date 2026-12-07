// import React from 'react'
import { Outlet } from "react-router-dom";
// import components
import { Email } from "../../common/Email/Email";

import { SocialMedia } from "../../common/SocialMedia/SocialMedia";


const AuthWrapper = () => {
  return (
    <div className="mt-4 min-h-screen flex flex-col justify-between">
 
      {/* content */}
      <Outlet />
      {/* footer */}
      <div className="flex h-28 gap-2 justify-end items-center px-24">
        {}
        <SocialMedia />
        <Email />
      </div>
    </div>
  );
};

export { AuthWrapper };
