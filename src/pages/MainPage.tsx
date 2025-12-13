import { Link, RouterProvider } from "react-router";
import "../css/MainPage.css";

export default function MainPage() {
  return (
    <>
      <div id="gamemode-wrapper">
        <nav id="selector-div">
          <h1>Select Gamemode</h1>
          <div id="div-selector-down">
            <Link to="/game/singleplayer">
              <div className="button">
                <p>Singleplayer</p>
              </div>
            </Link>
            <Link to="/game/singleplayer">
              <div className="button">
                <p>Multiplayer</p>
              </div>
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
