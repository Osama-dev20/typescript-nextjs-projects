const cover = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;

export const shelves = ["Reading", "To read", "Read"];

export const books = [
  { id: 1, title: "Harry Potter and the Chamber of Secrets", shelf: "Reading", cover: cover("9780439064873") },
  { id: 2, title: "Harry Potter and the Prisoner of Azkaban", shelf: "Reading", cover: cover("9780439136365") },
  { id: 3, title: "How Not to Die", shelf: "Reading", cover: cover("9781250066114") },

  { id: 4, title: "Little Fires Everywhere", shelf: "To read", cover: cover("9780735224292") },
  { id: 5, title: "Educated", shelf: "To read", cover: cover("9780399590504") },
  { id: 6, title: "Harry Potter and the Goblet of Fire", shelf: "To read", cover: cover("9780439139601") },

  { id: 7, title: "The Vanishing Half", shelf: "Read", cover: cover("9780525536291") },
  { id: 8, title: "Harry Potter and the Sorcerer's Stone", shelf: "Read", cover: cover("9780590353427") },
];