import BookCard from "../book/BookCard";

const FavoritesList = ({ books }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {books.map((book) => (
      <BookCard key={book.id} book={book} />
    ))}
  </div>
);

export default FavoritesList;
