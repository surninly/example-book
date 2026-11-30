import books from '@/data/books';
import Bookshelf from '@/components/Bookshelf';

export default function Home() {
  return <Bookshelf books={books} />;
}
