import { createBrowserRouter } from "react-router";
import RulesPage from "../pages/RulesPage";
import MainPage from "../pages/MainPage";
import GamePage from "../pages/GamePage";

export default createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: "/game",
    element: <GamePage />,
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
