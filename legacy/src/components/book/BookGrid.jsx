import BookCard from "./BookCard";

const BookGrid = ({ books }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {books.map((book, index) => (
      <BookCard key={book.id ?? `book-${index}`} book={book} />
    ))}
  </div>
);

export default BookGrid;
