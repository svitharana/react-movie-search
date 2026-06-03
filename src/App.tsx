import { useEffect, useState } from "react";
import MovieCard, { type Movie } from "./movie-card";
import getMovies from "./movie-search";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    async function loadData() {
      const data = await getMovies();
      setMovies(data.data.movies);
    }

    loadData();
  });
  return (
    <div>
      <div></div>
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
