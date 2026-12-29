import Shelf from "../components/Shelf";
import { books, shelves } from "../data/books";

export default function MyBooks() {
  const buttonStyle = "rounded-full bg-black px-6 py-3 text-white";

  return (
    <div>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-bold">My books</h1>
        <div className="flex gap-6">
          <button className={buttonStyle}>Add book</button>
          <button className={buttonStyle}>Add shelf</button>
        </div>
      </header>

      {shelves.map((shelf) => (
        <Shelf key={shelf} title={shelf} books={books.filter((b) => b.shelf === shelf)} />
      ))}
    </div>
  );
}