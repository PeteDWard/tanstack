import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { addNote, deleteNote, listNotes, toggleNote } from '../server/notes'

export const Route = createFileRoute('/')({
  // Runs on the server for the first page load, then over HTTP after that.
  loader: () => listNotes(),
  component: Home,
})

function Home() {
  const notes = Route.useLoaderData()
  const router = useRouter()
  const [title, setTitle] = useState('')

  async function handleAdd(event: FormEvent) {
    event.preventDefault()
    if (!title.trim()) return
    await addNote({ data: { title } })
    setTitle('')
    await router.invalidate() // Re-runs the loader to fetch fresh data.
  }

  async function handleToggle(id: number) {
    await toggleNote({ data: { id } })
    await router.invalidate()
  }

  async function handleDelete(id: number) {
    await deleteNote({ data: { id } })
    await router.invalidate()
  }

  return (
    <main>
      <h1>Notes</h1>

      <form onSubmit={handleAdd}>
        <input
          aria-label="New note"
          placeholder="Add a note"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {notes.length === 0 ? (
        <p>No notes yet.</p>
      ) : (
        <ul>
          {notes.map((note) => (
            <li key={note.id}>
              <label className={note.done ? 'done' : undefined}>
                <input
                  type="checkbox"
                  checked={note.done}
                  onChange={() => handleToggle(note.id)}
                />
                {note.title}
              </label>
              <button type="button" onClick={() => handleDelete(note.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
