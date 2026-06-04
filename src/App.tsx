import { useEffect, useState } from "react";
import MovieCard, { type Movie } from "./movie-card";
import getMovies, { type MovieFilters } from "./movie-search";
import DropDown from "./drop-down";
import { genres, quality, ratings, sortBy } from "./parameters";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [params, setParams] = useState<MovieFilters>();
  const [pageNumber, setPage] = useState(1);

  useEffect(() => {
    loadData();
  }, [pageNumber, params?.sort_by]);

  async function loadData() {
    const data = await getMovies({ ...params, limit: 5, page: pageNumber });
    setMovies(data.data.movies);
  }

  const handleMovieSearch = () => {
    loadData();
  };

  // creating page buttons
  const pagesBreaks = (num: number) => {
    const pages = Array.from({ length: num }, (_, index) => index + 1);
    return pages;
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
        <DropDown
          title="Rating"
          value={params?.minimum_rating || ""}
          data={ratings}
          onChange={(e) => {
            setParams({ ...params, minimum_rating: e.target.value });
          }}
        ></DropDown>
        <DropDown
          title="Quality"
          value={params?.quality || ""}
          data={quality}
          onChange={(e) => {
            setParams({ ...params, quality: e.target.value });
          }}
        ></DropDown>
        <button onClick={handleMovieSearch}>Search</button>
      </div>
      <div>
        <DropDown
          title="Sort by"
          value={params?.sort_by || ""}
          data={sortBy}
          onChange={(e) => {
            setParams({ ...params, sort_by: e.target.value });
          }}
        ></DropDown>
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
      <div>
        <label>Page {pageNumber}</label>
        {pagesBreaks(10).map((item) => (
          <button key={item} onClick={() => setPage(item)}>
            Page {item}
          </button>
        ))}
      </div>
    </div>
  );
}
export default App;
