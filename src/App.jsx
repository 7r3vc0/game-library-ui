import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import GameList from "./components/GameList";

 
const games = [
  // Xbox 360
  {
    id: 100101,
    title: "Batman: Arkham City",
    system: "Xbox 360",
    stock: 2,
  },
  {
    id: 100102,
    title: "Call of Duty: Modern Warfare 2",
    system: "Xbox 360",
    stock: 1,
  },
  {
    id: 100103,
    title: "Gears of War 3",
    system: "Xbox 360",
    stock: 3,
  },
  {
    id: 100104,
    title: "Halo 3",
    system: "Xbox 360",
    stock: 0,
  },
  {
    id: 100105,
    title: "Red Dead Redemption",
    system: "Xbox 360",
    stock: 2,
  },

  // Xbox Series X
  {
    id: 200101,
    title: "Forza Horizon 5",
    system: "Xbox Series X",
    stock: 3,
  },
  {
    id: 200102,
    title: "Halo Infinite",
    system: "Xbox Series X",
    stock: 1,
  },
  {
    id: 200103,
    title: "Hi-Fi Rush",
    system: "Xbox Series X",
    stock: 2,
  },
  {
    id: 200104,
    title: "Microsoft Flight Simulator",
    system: "Xbox Series X",
    stock: 0,
  },
  {
    id: 200105,
    title: "Starfield",
    system: "Xbox Series X",
    stock: 1,
  },

  // Nintendo Switch
  {
    id: 300101,
    title: "Animal Crossing: New Horizons",
    system: "Nintendo Switch",
    stock: 2,
  },
  {
    id: 300102,
    title: "Mario Kart 8 Deluxe",
    system: "Nintendo Switch",
    stock: 3,
  },
  {
    id: 300103,
    title: "Pokémon Scarlet",
    system: "Nintendo Switch",
    stock: 1,
  },
  {
    id: 300104,
    title: "Super Mario Bros. Wonder",
    system: "Nintendo Switch",
    stock: 0,
  },
  {
    id: 300105,
    title: "The Legend of Zelda: Tears of the Kingdom",
    system: "Nintendo Switch",
    stock: 2,
  },

  // Playstation 4
  {
    id: 400101,
    title: "Bloodborne",
    system: "Playstation 4",
    stock: 2,
  },
  {
    id: 400102,
    title: "Ghost of Tsushima",
    system: "Playstation 4",
    stock: 0,
  },
  {
    id: 400103,
    title: "God of War",
    system: "Playstation 4",
    stock: 3,
  },
  {
    id: 400104,
    title: "Grand Theft Auto V",
    system: "Playstation 4",
    stock: 1,
  },
  {
    id: 400105,
    title: "Marvel's Spider-Man",
    system: "Playstation 4",
    stock: 2,
  },

  // Playstation 5
  {
    id: 500101,
    title: "Demon's Souls",
    system: "Playstation 5",
    stock: 1,
  },
  {
    id: 500102,
    title: "Final Fantasy XVI",
    system: "Playstation 5",
    stock: 3,
  },
  {
    id: 500103,
    title: "Marvel's Wolverine",
    system: "Playstation 5",
    stock: 0,
  },
  {
    id: 500104,
    title: "Ratchet & Clank: Rift Apart",
    system: "Playstation 5",
    stock: 2,
  },
  {
    id: 500105,
    title: "Returnal",
    system: "Playstation 5",
    stock: 1,
  },
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  
  function handleSearchSubmit(event){
    event.preventDefault();
  };

  const filteredGames = games.filter((game) => 
    game.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header />
      <SearchBar
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearchSubmit={handleSearchSubmit}
      />
      <GameList games={filteredGames} />  
    </>
  );
}


export default App;