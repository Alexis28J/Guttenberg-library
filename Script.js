const baseUrl = "https://gutendex.com/books/";                           //*
const container = document.getElementById("booksContainer");
const searchInput = document.getElementById("searchInput");

// Carica libri iniziali
fetchBooks();    //*

// Cerca mentre digiti
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();
  fetchBooks(query);
});

async function fetchBooks(search = "") {
  container.innerHTML = "<p>Caricamento...</p>";

  try {
    const res = await fetch(baseUrl + (search ? `?search=${search}` : ""));
    const data = await res.json();
    renderBooks(data.results);
  } catch (error) {
    container.innerHTML = "<p>Errore nel caricamento dei libri.</p>";
  }
}

function renderBooks(books) {
  container.innerHTML = "";

  if (books.length === 0) {
    container.innerHTML = "<p>Nessun libro trovato.</p>";
    return;
  }

  books.forEach(book => {
    const div = document.createElement("div");
    div.className = "book";

    const img = book.formats["image/jpeg"] || "";
    const authors = book.authors.map(a => a.name).join(", ");

    div.innerHTML = `
      <img src="${img}" alt="Cover">
      <h3>${book.title}</h3>
      <p><strong>Autori:</strong> ${authors || "Sconosciuti"}</p>
    `;

    container.appendChild(div);
  });
}