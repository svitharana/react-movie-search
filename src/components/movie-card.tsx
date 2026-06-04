export interface Movie {
  title: string;
  year: number;
  rating: number;
  genres: string[];
  summary: string;
}

export default function MovieCard({
  title,
  year,
  rating,
  genres,
  summary,
}: Movie) {
  return (
    <div>
      <h2>{title}</h2>
      <h4>{year}</h4>
      <h5>{rating}</h5>
      <h5>{genres.join(" • ")}</h5>
      <p>{summary}</p>
    </div>
  );
}
