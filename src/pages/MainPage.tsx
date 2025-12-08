import { Link, RouterProvider } from "react-router";

export default function MainPage() {
  return (
    <>
      <div>
        <nav>
          <Link to="/game/singleplayer">Singleplayer</Link>
          <Link to="/game/multiplayer">Bikes</Link>
        </nav>
      </div>
    </>
  );
}
