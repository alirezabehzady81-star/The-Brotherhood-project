import { createBrowserRouter, Navigate } from "react-router-dom";

// Layouts
import { MainLayout } from "../../components/Layouts/MainLayout/MainLayout";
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

const Routes = createBrowserRouter([
    { path: "*", element: <Error404 /> },
    { path: "/", element: <MainLayout /> },
    { path: "/Authentication/singUp", element: <Navigate to="/Authentication/singUp/step1" replace /> },
    { path: "/Authentication/login", element: <Navigate to="/Authentication/logIn/step1" replace /> },
    { path: "/Authentication", element: <Navigate to="/Authentication/singUp/step1" replace /> },
    { path: "/Authentication",element:  <AuthWrapper />,children: [...AuthenticationRouter]},
    { path: "/userpanel",element: isLoggedIn()? <UserLayout />: <Navigate to="/Authentication/logIn/step1" replace />,children: [...UserPanelRouter]}
]);

export { Routes };