import { useParams, useNavigate } from "react-router-dom";
import { players } from "../../data";

function PlayerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const player = players.find((p) => p.id === Number(id));

  if (!player) return <h2 className="not-found">Jugador no encontrado</h2>;

  return (
    <div className="detail-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <div className="card">
        <img src={player.image} alt={player.name} />

        <div className="info">
          <span className="position-badge">{player.position}</span>

          <h2>{player.name}</h2>

          <p>
            <span>Fecha:</span> {player.birthDate}
          </p>

          <p>
            <span>Nacionalidad:</span> {player.nationality}
          </p>

          <p>
            <span>Peso:</span> {player.weigth} kg
          </p>

          <div className="skills">
            {player.skills.map((skill) => (
              <span key={skill} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlayerDetail;
