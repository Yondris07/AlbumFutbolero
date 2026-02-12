import { Link } from "react-router-dom";
import { players } from "../../data";
import "./album.css";

function Album() {
  return (
    <div className="album-container">
      <h1> Álbum de Jugadores</h1>
      <div className="players-grid">
        {players.map((player) => (
          <Link
            key={player.id}
            to={`/player/${player.id}`}
            className="player-card"
          >
            <img src={player.image} alt={player.name} />
            <h3>{player.name}</h3>
            <button>Ver detalles</button>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Album;
