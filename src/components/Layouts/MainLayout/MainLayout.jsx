// import React from 'react'
import { Outlet } from "react-router-dom";
// components import

import Footer from "../../partials/Footer/Footer";
import Header from "../../partials/Header/Header";


const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col ">
      <Header/>
      {/* pages information */}
      <Outlet />
     <Footer/>
    </div>
  );
};

export { MainLayout };
