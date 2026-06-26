import { useBookmarks } from "../context/BookmarkContext";
import { BookmarkIcon } from "./Icons";

export default function BookmarkButton({ title, large }) {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const saved = isBookmarked(title);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleBookmark(title);
      }}
      className={`bookmark-btn ${large ? "large" : ""}`}
    >
      <BookmarkIcon filled={saved} />
    </button>
  );
}