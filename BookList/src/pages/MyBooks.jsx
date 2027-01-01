import { useState } from "react";
import Shelf from "../components/Shelf";
import { books, shelves as initialShelves } from "../data/books";

export default function MyBooks() {
    
    const [shelves, setShelves] = useState(initialShelves);
    const [shelfName, setShelfName] = useState("");
    const [isOpen, setIsOpen] = useState(false);
  
    const buttonStyle = "rounded-full bg-black px-6 py-3 text-white";
  
    function handleAddShelf(e) {
  e.preventDefault();

  const name = shelfName.trim();

  if (!name) return;

  if (shelves.some(s => s.toLowerCase() === name.toLowerCase())) {
    return;
  }

  setShelves(prev => [...prev, name]);

  setShelfName("");
  setIsOpen(false);
}

  return (
    <div>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-bold">My books</h1>
        <div className="flex gap-6">

          <button className={buttonStyle}>Add Books</button>
          
          <button
          className={buttonStyle}
          onClick={() => setIsOpen(true)}>
          Add shelf
        </button>
          
        </div>
      </header>

{isOpen && (
  <form onSubmit={handleAddShelf} className="mt-6 flex gap-4">
    <input
      type="text"
      placeholder="Shelf name"
      value={shelfName}
      onChange={(e) => setShelfName(e.target.value)}
      className="rounded-lg border px-4 py-2"
    />

    <button type="submit" className={buttonStyle}>
      Create
    </button>

    <button
      type="button"
      onClick={() => setIsOpen(false)}
    >
      Cancel
    </button>
  </form>
)}

      {shelves.map((shelf) => (
        <Shelf key={shelf} title={shelf} books={books.filter((b) => b.shelf === shelf)} />
      ))}
    </div>
  );
}