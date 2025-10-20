import { createBrowserRouter } from "react-router";
import Mainlayout from "../Layout/Mainlayout";
import Home from "../pages/Home";
import Categorynews from "../pages/Categorynews";
import Loding from "../componanats/Loding";
import Authlayout from "../Layout/Authlayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Newsdetails from "../componanats/Newsdetails";
import PrivateRoute from "../providar/PrivateRoute";
import Loading from "../componanats/Loading";


 export const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout></Mainlayout>,
    children: [
        {
            index: true,
            element: <Home></Home>
        },
        {
            path:'/category/:id',
            element: <Categorynews></Categorynews>,
            loader: ()=> fetch('../news.json'),
            hydrateFallbackElement: <Loading></Loading>
        }
    ]
  },
  {
    path: "/auth",
    element: <Authlayout></Authlayout>,
    children: [
      {
        path: '/auth/login',
        element: <Login></Login>
      },
      {
        path: '/auth/register',
        element: <Register></Register>
      }
    ]
  },
  {
    path: "/newsdetails/:id",
    element:<PrivateRoute>
       <Newsdetails></Newsdetails>
    </PrivateRoute>,
    loader: ()=> fetch('/news.json'),
    hydrateFallbackElement: <Loading></Loading>
  },
  {
    path: "/*",
    element: <div>404 error</div>,
  },
]);