import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Main } from "./Components/Main/Main";
import { Sidebar } from "./Components/Sidebar/Sidebar";
import { Error } from "./Error";
export const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Sidebar />
          <Main />
        </>
      ),
    },

    {
      path: "*",
      element: <Error />,
    },
  ]);
  return <RouterProvider router={router}></RouterProvider>;
};