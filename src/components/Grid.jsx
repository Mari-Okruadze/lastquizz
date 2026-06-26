import MovieCard from "./MovieCard";

export default function Grid({ movies, label }) {
  if (!movies.length) return null;

  return (
    <section className="grid-section">
      <h2 className="section-title">{label}</h2>
      <div className="movie-grid">
        {movies.map((m) => (
          <div key={m.title} className="grid-item-wrap">
            <MovieCard movie={m} />
          </div>
        ))}
      </div>
    </section>
  );
}