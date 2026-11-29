import GameListItem from "./GameListItem";

export default function GameList({ games }) {
  return (
    <ul className="game-list">
      {games.map((game) => (
        <li key={game.id} className="game-card">
          <h3 className="game-title">{game.title}</h3>
          <p className="game-system">{game.system}</p>
          <p className={`game-stock game-stock-${game.stock === 0 ? "out" : "in"}`}>
            {game.stock === 0 ? "Out of stock" : `${game.stock} in stock`}
          </p>
        </li>
      ))}
    </ul>
  );
}