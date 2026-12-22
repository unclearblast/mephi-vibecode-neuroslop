import type { Book } from '../types'

interface BookListProps {
  books: Book[]
  loading: boolean
  error: boolean
  totalCount: number
  onRetry: () => void
}

function BookList({ books, loading, error, totalCount, onRetry }: BookListProps) {
  if (loading) {
    return <p className="text-slate-600">Загрузка книг…</p>
  }
  if (error) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-red-600">Не удалось загрузить книги</p>
        <button
          type="button"
          onClick={onRetry}
          className="self-start rounded-lg bg-indigo-600 px-3 py-1.5 text-sm text-white hover:bg-indigo-700"
        >
          Повторить загрузку
        </button>
      </div>
    )
  }
  if (books.length === 0) {
    return (
      <p className="text-slate-600">
        {totalCount === 0 ? 'Книг пока нет' : 'Ничего не найдено'}
      </p>
    )
  }
  return (
    <ul className="flex flex-col gap-2">
      {books.map((book) => (
        <li key={book.id} className="rounded-lg border border-slate-200 bg-white p-3">
          <span className="font-semibold text-slate-900">{book.title}</span>
          <span className="text-slate-500"> — {book.author}</span>
        </li>
      ))}
    </ul>
  )
}

export default BookList