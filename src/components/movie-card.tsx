export interface Movie {
  title: string;
  medium_cover_image: string;
  year: number;
  rating: number;
  genres: string[];
  summary: string;
}

export default function MovieCard({
  title,
  medium_cover_image,
  year,

  rating,
  genres,
  summary,
}: Movie) {
  return (
    <div className="movie-card">
      <h2>{title}</h2>
      <img src={medium_cover_image} />
      <h4>{year}</h4>
      <h5>{rating}</h5>
      <h5>{genres.join(" • ")}</h5>
      <p>{summary}</p>
    </div>
  );
}
