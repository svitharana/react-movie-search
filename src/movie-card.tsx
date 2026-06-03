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
      <h1>{title}</h1>
      <h2>{year}</h2>
      <h3>{rating}</h3>
      <h3>{genres}</h3>
      <p>{summary}</p>
    </div>
  );
}
