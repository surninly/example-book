'use client';

import books from '@/data/books';
import Bookshelf from '@/components/Bookshelf';
import BookCard from '@/components/BookCard';
import Shelf from '@/components/Shelf';

// page.js에서 서로 다른 책의 props를 전달해 카드를 구성합니다.
function renderBook(book, onToggleRead) {
  return (
    <BookCard
      key={book.id}
      emoji={book.emoji}
      title={book.title}
      author={book.author}
      pages={book.pages}
      desc={book.desc}
      rating={book.rating}
      isRead={book.isRead}
      isBest={book.isBest}
      onToggleRead={() => onToggleRead(book.id)}
    />
  );
}

// 장르마다 호출하여 Shelf 4개에 BookCard 총 9개를 넣습니다.
function renderShelf({ title, children }) {
  return <Shelf title={title}>{children}</Shelf>;
}

export default function Home() {
  return (
    <Bookshelf
      books={books}
      renderBook={renderBook}
      renderShelf={renderShelf}
    />
  );
}
