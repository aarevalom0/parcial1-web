"use client"
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const BookList = () => {

    const [books, setBooks] = useState([]);


    useEffect(() => {
    fetch("http://127.0.0.1:8080/api/books")
      .then(res => res.json())
      .then(data => setBooks(data));
    }, []);

    const addBook = async (book) => {
    const res = await fetch("http://127.0.0.1:8080/api/books", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(author),
        });
    const newAuthor = await res.json();
    setAuthors([...authors, newAuthor]);
    };


    const updateAuthor = async (id, updated) => {
        await fetch(`http://127.0.0.1:8080/api/authors/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updated),
            });
        setAuthors(authors.map(a => a.id === id ? { ...a, ...updated } : a));
    };


    const deleteAuthor = async (id) => {
        await fetch(`http://127.0.0.1:8080/api/authors/${id}`, { 
                method: "DELETE", 
                headers: {
                    "Content-Type" : "application/json"
                } 
            });
        setAuthors(authors.filter(a => a.id !== id));
    };



return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Libros</h1>
      <div className="mb-4">
        <Link
          href="/crear"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Crear Autor
        </Link>
      </div>

      <table className="w-full border-collapse border border-gray-300">
        <thead >
          <tr>
            <th className="border border-gray-300 px-4 py-2">Imagen</th>
            <th className="border border-gray-300 px-4 py-2">Título</th>
            <th className="border border-gray-300 px-4 py-2">Fecha de Publicación</th>
            <th className="border border-gray-300 px-4 py-2">Descripción</th>
          </tr>
        </thead>
            <tbody>
            {books.map((book) => (
            <tr key={book.id} >
              <td className="border border-gray-300 px-4 py-2 text-center">
                <img
                    src={book.image} 
                    alt={book.title}
                    width={50}
                    height={50}
                    className="object-cover rounded-full"
                />
              </td>
              <td className="border border-gray-300 px-4 py-2">{book.name}</td>
              <td className="border border-gray-300 px-4 py-2">{book.publishingDate}</td>
              <td className="border border-gray-300 px-4 py-2">
                {book.description}
              </td>

              <td className="border border-gray-300 px-4 py-2 space-x-2 text-center">
                <Link
                  href={`/books/${book.id}`}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Detalle
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default BookList;