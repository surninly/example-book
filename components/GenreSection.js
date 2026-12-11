// R4. map으로 책을 순회하고, page.js의 JSX로 책장과 카드를 구성합니다.
export default function GenreSection({ label, books, onToggleRead, renderBook, renderShelf }) {
  return renderShelf({
    title: `${label} (${books.length})`,
    children: books.length === 0 ? (
      <p className="empty">아직 등록된 책이 없습니다.</p>
    ) : (
      <div className="book-grid">
        {books.map((book) => renderBook(book, onToggleRead))}
      </div>
    ),
  });
}
