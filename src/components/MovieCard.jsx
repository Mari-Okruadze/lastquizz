import BookmarkButton from "./BookmarkButton";
import { MovieIcon, TVIcon } from "./Icons";

export default function MovieCard({ movie }) {
  const img = movie.thumbnail.regular;

  return (
    <div className="movie-card">
      <picture>
        <source media="(min-width: 1024px)" srcSet={img.large} />
        <source media="(min-width: 768px)" srcSet={img.medium} />
        <img src={img.small} alt={movie.title} className="card-img" />
      </picture>
      <div className="card-bookmark-wrap">
        <BookmarkButton title={movie.title} />
      </div>
      <div className="card-info-overlay">
        <div className="card-meta">
          <span>{movie.year}</span>
          <span className="dot" />
          <span className="category-wrap">
            {movie.category === "Movie" ? <MovieIcon /> : <TVIcon />}
            {movie.category}
          </span>
          <span className="dot" />
          <span>{movie.rating}</span>
        </div>
        <p className="card-title">{movie.title}</p>
      </div>
    </div>
  );
}