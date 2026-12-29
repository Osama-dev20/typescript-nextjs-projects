export default function Shelf({ title, books }) {
  return (
    <section className="mt-12">
      <div className="flex items-baseline gap-4">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <button className="text-sm uppercase text-gray-500">View all</button>
      </div>

      <ul className="flex gap-9 overflow-x-auto px-12 pt-6">
        {books.map((book) => (
          <li key={book.id} className="shrink-0">
            <img src={book.cover} alt={book.title} className="h-45 w-30 object-cover shadow-2xl" />
          </li>
        ))}
        <li className="shrink-0">
          <button className="flex h-45 w-30 flex-col items-center justify-center text-indigo-700 shadow-2xl">
            <span className="text-5xl font-light">+</span>
            <span className="text-xs">Add book</span>
          </button>
        </li>
      </ul>

      {/* خشبة الرف */}
      <div className="h-4 rounded-b-xl bg-white shadow-xl" />
    </section>
  );
}