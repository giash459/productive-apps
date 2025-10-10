import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import ErrorPage from "../ErrorPage/ErrorPage";
import Home from "../Home/Home";
import Apps from "../Apps/Apps";
import Installation from "../Installation/Installation";
import AppDetails from "../AppDetails/AppDetails";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                loader: () => fetch('/appsData1.json'),
                path: "/",
                Component: Home
            },
            {
                path: "/apps",
                loader: () => fetch('/appsData2.json'),
                Component: Apps
            },
            {
                path: "/installation",
                loader: () => fetch('/appsData2.json'),
                Component: Installation
            },
            {
                path: '/appDetails/:id',
                loader: () => fetch('/appsData2.json'),
                Component: AppDetails
            }
        ]
    }
])