import { useState, FormEvent } from 'react'

interface BookFormProps {
  onSubmit: (title: string, author: string) => Promise<void>
}

function BookForm({ onSubmit }: BookFormProps) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedAuthor = author.trim()
    if (!trimmedTitle || !trimmedAuthor) {
      setError('Заполните название и автора (не только пробелы)')
      return
    }
    setError('')
    setIsSubmitting(true)
    try {
      await onSubmit(trimmedTitle, trimmedAuthor)
      setTitle('')
      setAuthor('')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Название книги"
        className="rounded-lg border border-slate-300 bg-white px-3 py-2"
      />
      <input
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Автор"
        className="rounded-lg border border-slate-300 bg-white px-3 py-2"
      />
      {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700 disabled:opacity-60"
      >
        {isSubmitting ? 'Добавление…' : 'Добавить'}
      </button>
    </form>
  )
}

export default BookForm