import { gamesData } from "./data/games";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import GameList from "./components/GameList";
import "./App.css";


function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [games, setGames] = useState([]); //Start as not loaded yet
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if(!submittedSearch) return; // don't fetch on initial empty state

    async function fetchGames() {
      try{
        setIsLoading(true);
        setError(null);
        
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        const filtered = gamesData.filter((game) => 
          game.title.toLowerCase().includes(submittedSearch.toLowerCase())
        );

        setGames(filtered); //placeholder
      }   catch (err) {
        setError(err.message || "Something went wrong");
        setGames([]); //avoid stale data
      } finally {
        setIsLoading(false)
      }
    }
    fetchGames();
  }, [submittedSearch])
  
  function handleSearchSubmit(event){
    event.preventDefault();
    setSubmittedSearch(searchTerm);
  };

  console.log(submittedSearch);

  return (
    <div className="app-root retro-arcade">
      <Header />
      <main className="app-main">

        <SearchBar
          searchTerm={searchTerm}
          onSearchTermChange={setSearchTerm}
          onSearchSubmit={handleSearchSubmit}
        />
        {isLoading ? (
          <p>Loading games...</p>
        ) : error ? (
          <p style={{ color:"red"  }}>{error}</p>
        ) : !games.length && submittedSearch ? (
          <p>No games found for "{submittedSearch}".</p>
        ) : (
          <GameList games={games} />
        )}  
      </main>
    </div>
  );
}


export default App;