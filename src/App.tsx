import { useEffect, useState } from "react";
import MovieCard, { type Movie } from "./components/movie-card";
import getMovies, { type MovieFilters } from "./components/movie-search";
import DropDown from "./components/drop-down";
import { genres, quality, ratings, sortBy } from "./parameters";
import SearchBar from "./components/search-bar";
import "./App.css";
import "./components/components.css";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [params, setParams] = useState<MovieFilters>();
  const [pageNumber, setPage] = useState(1);

  useEffect(() => {
    loadData();
  }, [pageNumber, params?.sort_by]);

  async function loadData() {
    const data = await getMovies({ ...params, limit: 20, page: pageNumber });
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
      <div className="filterContainer">
        <SearchBar
          searchValue={params?.query_term || ""}
          onChange={(e) => setParams({ ...params, query_term: e.target.value })}
        ></SearchBar>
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
      <div className="movieContainer">
        <DropDown
          title="Sort by"
          value={params?.sort_by || ""}
          data={sortBy}
          onChange={(e) => {
            setParams({ ...params, sort_by: e.target.value });
          }}
        ></DropDown>
        <div className="moviesGrid">
          {movies.map((item) => (
            <MovieCard
              title={item.title}
              medium_cover_image={item.medium_cover_image}
              year={item.year}
              rating={item.rating}
              genres={item.genres}
              summary={item.summary}
            ></MovieCard>
          ))}
        </div>
      </div>
      <div className="pageContainer">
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
