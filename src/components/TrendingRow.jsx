import TrendingCard from "./TrendingCard";

export default function TrendingRow({ movies }) {
  return (
    <section className="trending-section">
      <h2 className="section-title">Trending</h2>
      <div className="trending-row-scroll">
        {movies.map((m) => (
          <TrendingCard key={m.title} movie={m} />
        ))}
      </div>
    </section>
  );
}