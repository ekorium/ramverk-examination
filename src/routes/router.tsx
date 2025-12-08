import { createBrowserRouter } from "react-router";
import RulesPage from "../pages/RulesPage";
import MainPage from "../pages/MainPage";

export default createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: "/game",
    element: <div>Game</div>,
  },
  {
    path: "/settings",
    element: <div>Inställningar</div>,
  },
  {
    path: "/rules",
    element: <RulesPage />,
  },
]);
