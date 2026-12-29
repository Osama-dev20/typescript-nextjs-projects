import React from "react";
import ImportContactsIcon from "@mui/icons-material/ImportContacts";

const Books = [
  { id: 1, title: "React Basics", author: "Alex Morgan", price: "$20", unavailable: true, color: "#1D4ED8" },
  { id: 2, title: "JavaScript", author: "David Flanagan", price: "$30", unavailable: false, color: "#A16207" },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", price: "$25", unavailable: false, color: "#164E63" },
  { id: 4, title: "HTML & CSS", author: "Jon Duckett", price: "$15", unavailable: true, color: "#9F1239" },
  { id: 5, title: "The Pragmatic Programmer", author: "Andrew Hunt", price: "$40", unavailable: false, color: "#7C3AED" },
  { id: 6, title: "Python Crash Course", author: "Eric Matthes", price: "$35", unavailable: false, color: "#166534" },
];

function BooksProgramming() {
  return (
    <div>
      <h1 className="mb-2 text-xl font-bold">Discover your next book</h1>
      <p className="mb-2 text-gray-600">Explore our collection of programming books.</p>
      <h3 className="mb-4">Available Books: {Books.filter((b) => !b.unavailable).length}</h3>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Books.map((book) => (
          <div key={book.id} className="rounded-2xl border border-gray-200 bg-white p-2 text-right">
           
            <div className="flex justify-center rounded-lg py-3" style={{ backgroundColor: `${book.color}14` }}>
              <div
                className="flex h-24 w-[72px] flex-col justify-between overflow-hidden rounded-md p-2 text-white"
                style={{ backgroundColor: book.color }}
              >
                <span className="break-words text-xs font-bold">{book.title}</span>
                <ImportContactsIcon className="self-end" fontSize="small" />
              </div>
            </div>

            <h2 className="mt-3 font-semibold text-slate-800">{book.title}</h2>
            <p className="mt-2 text-sm text-gray-500">{book.author}</p>
            <p className="mt-2 text-lg font-semibold">{book.price}</p>
            <p className={`my-2 text-sm ${book.unavailable ? "text-red-600" : "text-green-700"}`}>
              {book.unavailable ? "Out of Stock" : "In Stock"}
            </p>

            <button
              disabled={book.unavailable}
              className="w-full rounded-lg bg-blue-600 py-2 text-sm text-white disabled:bg-slate-200 disabled:text-gray-500"
            >
              {book.unavailable ? "Unavailable" : "Buy Now"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BooksProgramming;