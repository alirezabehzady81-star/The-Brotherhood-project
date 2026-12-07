import { createBrowserRouter, Navigate } from "react-router-dom";

// Layouts

import { AuthWrapper } from "../../components/Layouts/AuthLayout/AuthWrapper";
import UserLayout from "../../components/Layouts/UserLayout/UserLayout.jsx";

// Routers
import { AuthenticationRouter } from "./Authentication.router";
import { UserPanelRouter } from "./UserPanel.router.jsx";

// Pages
import Error404 from "../../pages/Errors/Error404/Error404";

const isLoggedIn = () => {
    return Boolean(localStorage.getItem("accessToken"));
}; 





// import { MainLayout } from "../../";
import {Landing} from "../../pages/Landing/Landing";
import ArticlesNews from "../../pages/Articles&News/Articles&News";
import { ArticleNewsDetails } from "../../pages/Articles&News/ArticlesNews and details/ArticleNewsDetails";
import { MainLayout } from "../../components/Layouts/MainLayout/MainLayout.jsx";
// import UserProfile from "../../pages/Userprofile/UserProfile";
// import { Profile } from "../../pages/Userprofile/Dashboard/Profile";
// import MyCourses from "../../pages/Userprofile/Dashboard/MyCourses";
// import Reserved from "../../pages/Userprofile/Dashboard/Reserved";
// import Favorites from "../../pages/Userprofile/Dashboard/Favorites";
// import Security from "../../pages/Userprofile/Dashboard/Security";
// import Comments from "../../pages/Userprofile/Dashboard/Comments";

const Routes = createBrowserRouter([

   {
    element: <MainLayout/>,
    children: [
      { path: "*", element: <Error404 /> },
{ path: "/", element: <Landing /> },
    { path: "/Authentication/singUp", element: <Navigate to="/Authentication/singUp/step1" replace /> },
    { path: "/Authentication/login", element: <Navigate to="/Authentication/logIn/step1" replace /> },
    { path: "/Authentication", element: <Navigate to="/Authentication/singUp/step1" replace /> },
    { path: "/Authentication",element:  <AuthWrapper />,children: [...AuthenticationRouter]},
    { path: "/userpanel",element: isLoggedIn()? <UserLayout />: <Navigate to="/Authentication/logIn/step1" replace />,children: [...UserPanelRouter]},
      {
    path: "/ArticlesNews",
    element: <ArticlesNews/>,
  
  },
      {
   path: "/ArticlesNewsDetail/:id",
    element: <ArticleNewsDetails/>,
  
  },
  
  
  
  ]},


  // {
  //   path: "/",
   
  //   children: [{ path: "/", element: <Landing /> }],
  // },
    {
    path: "/ArticlesNews",
    element: <ArticlesNews/>,
  
  },
      {
   path: "/ArticlesNewsDetail/:id",
    element: <ArticleNewsDetails/>,
  
  },
  
//         {
//     path: "/dashboard",
//     element: <UserProfile/>,
//     children: [
// { path: "/dashboard/profile", element: <Profile/> },
// { path: "/dashboard/my-courses", element: <MyCourses/> },
// { path: "/dashboard/reserved", element: <Profile/> },
// { path: "/dashboard/comments", element: <Comments/> },
// { path: "/dashboard/reserved", element: <Reserved/> },
// { path: "/dashboard/favorites", element: <Favorites/> },
// { path: "/dashboard/security", element: <Security/> },
//     ],
//   },
]);

export { Routes };