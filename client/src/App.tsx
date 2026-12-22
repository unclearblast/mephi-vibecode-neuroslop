import { useEffect, useState } from 'react'
import type { Book } from './types'
import BookForm from './components/BookForm'
import BookList from './components/BookList'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [search, setSearch] = useState('')

  const fetchBooks = async () => {
    try {
      setLoading(true)
      setError(false)
      const res = await fetch('/api/items')
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }
      const data: Book[] = await res.json()
      setBooks(data)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  const handleAdd = async (title: string, author: string) => {
    setSubmitError('')
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author }),
      })
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }
      const created: Book = await res.json()
      setBooks((prev) => [...prev, created])
    } catch {
      setSubmitError('Не удалось добавить книгу. Проверьте, что сервер запущен.')
    }
  }

  const filtered = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto flex max-w-2xl flex-col gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Книжная полка</h1>

        <BookForm onSubmit={handleAdd} />
        {submitError && (
          <p className="text-sm text-red-600" role="alert">{submitError}</p>
        )}

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск по названию или автору"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2"
        />

        {!loading && !error && (
          <p className="text-sm text-slate-500">
            Показано {filtered.length} из {books.length}
          </p>
        )}

        <BookList
          books={filtered}
          loading={loading}
          error={error}
          totalCount={books.length}
          onRetry={fetchBooks}
        />
      </div>
    </div>
  )
}

export default App