import { useEffect, useState } from "react";
import MovieCard, { type Movie } from "./movie-card";
import getMovies, { type MovieFilters } from "./movie-search";
import DropDown from "./drop-down";
import { genres } from "./filters";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [params, setParams] = useState<MovieFilters>();

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const data = await getMovies({ ...params, limit: 10 });
    setMovies(data.data.movies);
  }

  const handleMovieSearch = () => {
    loadData();
  };

  return (
    <div>
      <div>
        <DropDown
          title="Genre"
          value={params?.genre || ""}
          data={genres}
          onChange={(e) => {
            setParams({ ...params, genre: e.target.value });
          }}
        ></DropDown>
        {/* <DropDown
          title="Year"
          value={selectedGenre}
          data={}
          onChange={setSelectedGenre}
        ></DropDown> */}
        <button onClick={handleMovieSearch}>Search</button>
      </div>
      <div>
        {movies.map((item) => (
          <MovieCard
            title={item.title}
            year={item.year}
            rating={item.rating}
            genres={item.genres}
            summary={item.summary}
          ></MovieCard>
        ))}
      </div>
    </div>
  );
}
export default App;
