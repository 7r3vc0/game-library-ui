export default function GameListItem({game}) {
    return(
        <tr>
            <td>{game.system}</td>
            <td>{game.title}</td>
            <td>{game.id}</td>
            <td>{game.stock}</td>
        </tr>
    );
}