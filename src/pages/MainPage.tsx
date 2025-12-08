import { Link, RouterProvider } from "react-router";
import "../css/MainPage.css";

export default function MainPage() {
  return (
    <>
      <div id="gamemode-wrapper">
        <nav id="selector-div">
          <Link to="/game/singleplayer">Singleplayer</Link>
          <Link to="/game/multiplayer">Multiplayer</Link>
        </nav>
      </div>
    </>
  );
}
