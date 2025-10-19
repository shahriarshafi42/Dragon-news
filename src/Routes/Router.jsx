import { createBrowserRouter } from "react-router";
import Mainlayout from "../Layout/Mainlayout";
import Home from "../pages/Home";
import Categorynews from "../pages/Categorynews";
import Loding from "../componanats/Loding";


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
            hydrateFallbackElement: <Loding></Loding>
        }
    ]
  },
  {
    path: "/auth",
    element: <div>auth</div>,
  },
  {
    path: "/news",
    element: <div>news</div>,
  },
  {
    path: "/*",
    element: <div>404 error</div>,
  },
]);