import GameListItem from "./GameListItem";

export default function GameList({ games }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>System</th>
                    <th>Title</th>
                    <th>ID</th>
                    <th>Stock</th>
                </tr>
            </thead>
            <tbody>
                {games.map((game) => (
                    <GameListItem key={game.id} game={game} />
                ))}
            </tbody>
        </table>
    );
}