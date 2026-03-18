import Book from './Book';
export default function Library({books}) {

    return (
        <div>
            <li>{books.map(book => <Book key={book.id} book={book}></Book>)}</li>
        </div>
    )
}