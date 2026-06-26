import BookmarkButton from "./BookmarkButton";
import { MovieIcon, TVIcon } from "./Icons";

export default function TrendingCard({ movie }) {
  const img = movie.thumbnail.regular;

  return (
    <div className="trending-card">
      <picture>
        <source media="(min-width: 768px)" srcSet={img.medium} />
        <img src={img.small} alt={movie.title} className="card-img" />
      </picture>
      <div className="card-bookmark-wrap">
        <BookmarkButton title={movie.title} large />
      </div>
      <div className="trending-info-overlay">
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
        <p className="trending-title">{movie.title}</p>
      </div>
    </div>
  );
}