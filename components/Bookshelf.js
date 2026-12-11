'use client';

import { useState } from 'react';
import GenreSection from './GenreSection';

const genres = [
  { key: 'novel', label: '📖 소설' },
  { key: 'essay', label: '✍️ 에세이' },
  { key: 'it', label: '💻 IT' },
  { key: 'poem', label: '🌸 시' },
];

const genreTabs = [{ key: 'all', label: '전체' }, ...genres];

export default function Bookshelf({ books: initialBooks, renderBook, renderShelf }) {
  // W1-1. page.js가 전달한 책을 클라이언트 상태로 관리합니다.
  const [books, setBooks] = useState(initialBooks);
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  // W1-2, W1-3. 제목 검색과 장르 조건을 함께 적용합니다.
  const keyword = search.trim().toLowerCase();
  const filteredBooks = books.filter((book) => (
    book.title.toLowerCase().includes(keyword)
    && (selectedGenre === 'all' || book.genre === selectedGenre)
  ));
  const visibleGenres = genres.filter((genre) => (
    selectedGenre === 'all' || genre.key === selectedGenre
  ));

  // 통계는 검색 결과가 아니라 전체 책의 현재 읽음 상태를 기준으로 합니다.
  const readBooks = books.filter((book) => book.isRead);
  const progress = books.length === 0
    ? 0
    : Math.round((readBooks.length / books.length) * 100);
  const topBooks = books.filter((book) => book.rating === 5);

  // W1-4. 기존 배열을 변경하지 않고 해당 책의 읽음 상태만 전환합니다.
  function toggleRead(bookId) {
    setBooks((currentBooks) => currentBooks.map((book) => (
      book.id === bookId ? { ...book, isRead: !book.isRead } : book
    )));
  }

  return (
    <main className="bookshelf-page">
      <header className="page-header">
        <h1><span aria-hidden="true">📚</span> 나의 책장</h1>
        <div className="reading-stats" aria-label="독서 현황">
          <p className="stat">전체 <strong>{books.length}</strong>권</p>
          <p className="stat">다 읽은 책 <strong>{readBooks.length}</strong>권</p>
          <p className="stat">독서 진행률 <strong>{progress}</strong>%</p>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="독서 진행률"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        {topBooks.length > 0 && (
          <p className="recommendation">
            <span aria-hidden="true">⭐</span>
            <span>별점 5점 추천: {topBooks.map((book) => book.title).join(', ')}</span>
          </p>
        )}
      </header>

      <div className="bookshelf-controls">
        <label className="search-label" htmlFor="book-search">책 제목 검색</label>
        <input
          id="book-search"
          className="book-search"
          type="search"
          placeholder="찾고 싶은 책 제목을 입력하세요"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className="genre-tabs" role="group" aria-label="장르 선택">
          {genreTabs.map((genre) => (
            <button
              key={genre.key}
              className={selectedGenre === genre.key ? 'genre-tab is-active' : 'genre-tab'}
              type="button"
              aria-pressed={selectedGenre === genre.key}
              aria-controls="book-results"
              onClick={() => setSelectedGenre(genre.key)}
            >
              {genre.label}
            </button>
          ))}
        </div>
      </div>

      {/* W1-5. 검색과 장르 조건을 모두 적용한 결과 권수를 표시합니다. */}
      <p className="result-count" role="status" aria-live="polite" aria-atomic="true">
        검색 결과 <strong>{filteredBooks.length}</strong>권
      </p>
      <div id="book-results">
        {filteredBooks.length === 0 && keyword !== '' ? (
          <p className="empty search-empty">
            검색 조건에 맞는 책이 없습니다. 다른 제목을 검색하거나 장르를 바꿔 보세요.
          </p>
        ) : (
          visibleGenres.map((genre) => (
            <GenreSection
              key={genre.key}
              label={genre.label}
              books={filteredBooks.filter((book) => book.genre === genre.key)}
              onToggleRead={toggleRead}
              renderBook={renderBook}
              renderShelf={renderShelf}
            />
          ))
        )}
      </div>

      <footer className="page-footer">한 권씩 채워 가는 나만의 책장</footer>
    </main>
  );
}
