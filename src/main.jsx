import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Cart from "./Components/Cart.jsx";
import Offer from "./Components/Offer.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SignIn from "./Components/SignIn.jsx";
import Body from "./Components/Body.jsx";
import Error from "./Components/Error.jsx";
import RestaurantDetail from "./Components/RestaurantDetail.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error/>,
    children: [
        {
        path: "/",
        element:
           <Body/>,
        
       },
      {
        path: "/offer",
        element: <Offer />,
      },

      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/signIn",
        element: <SignIn/>,
      },
      {
        path:"/restaurant/:id",
        element: <RestaurantDetail/>
      }
    ],
  },

   
]);

createRoot(document.getElementById("root")).render(
  // <App />

  <RouterProvider router={router} />,
);
