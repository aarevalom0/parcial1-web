"use client"
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import BookList from "@/components/bookList";


type Review = {
  id: string;
  name: string;
  source: string;
  description: string;
};

type Editorial = {
  id: string;
  name: string;

};

type Book = {
  id: string;
  name: string;
  image: string;
  isbn: string;
  publishingDate: string;
  description: string;
  editorial: Editorial;
  reviews?: Review[];
};

const BookDetail = ({ params }: { params: { id: string } }) => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    fetch(`http://127.0.0.1:8080/api/books/${params.id}`)
      .then(res => res.json())
      .then(data => setBooks(Array.isArray(data) ? data : [data]));
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
        <h1 className="text-3xl font-bold mb-6">Detalle del Libro</h1>
        <div className="max-w-2xl w-full bg-white shadow-md rounded p-6">
          {books.map((book) => (
            <div key={book.id} className="mb-4">
              <h2 className="text-2xl font-semibold mb-4">{book.name}</h2>
              <img src={book.image} alt={book.name} className="w-32 h-48 object-cover mb-4" />
              <p className="mb-2"><strong>ISBN:</strong> {book.isbn}</p>
              <p className="mb-2"><strong>Fecha de Publicación:</strong> {book.publishingDate}</p>
              <p className="mb-4"><strong>Descripción:</strong> {book.description}</p>
              <p className="mb-4"><strong>Editorial:</strong> {book.editorial.name}</p>
              <h3 className="text-xl font-semibold mb-2">Reseñas:</h3>
              {book.reviews && book.reviews.length > 0 ? (
                <ul className="list-disc list-inside">
                  {book.reviews.map((review) => (
                    <li key={review.id} className="mb-2">
                      <p className="font-semibold">{review.name}</p>
                      <p className="text-sm text-gray-600">{review.source}</p>
                      <p>{review.description}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No hay reseñas disponibles.</p>
              )}
            </div>
          ))}
        </div>
    </main>
  );
}

export default BookDetail;