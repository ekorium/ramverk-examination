// schackbräde 8x8 rutor
// poängsystem
// Timer
// gamebuttons (ge upp osv...)
// chat

import { Link, RouterProvider } from "react-router";
import "../css/GamePage.css";

export default function GamePage() {
  return (
    <>
      <div>
        <nav>
          <Link to="/game/singleplayer">Singleplayer</Link>
          <Link to="/game/multiplayer">Multiplayer</Link>
        </nav>
      </div>
    </>
  );
}
