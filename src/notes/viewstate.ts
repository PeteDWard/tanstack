import { useRouter } from '@tanstack/react-router'
import { useState, type FormEvent } from 'react'
import { createNote } from './endpoints/create'
import { deleteNote } from './endpoints/delete'
import { toggleNote } from './endpoints/toggle'

// Holds the form state and actions for the notes view, so view.tsx only renders.
// The notes themselves come from the route's loader, so there's no list state here.
export function useNotesViewState() {
  const router = useRouter()
  const [title, setTitle] = useState('')

  // Runs a server function, then re-runs the route loader to fetch fresh data.
  async function run(action: () => Promise<void>) {
    await action()
    await router.invalidate()
  }

  async function add(event: FormEvent) {
    event.preventDefault()
    if (!title.trim()) return
    await run(() => createNote({ data: { title } }))
    setTitle('')
  }

  return {
    title,
    setTitle,
    add,
    toggle: (id: number) => run(() => toggleNote({ data: { id } })),
    remove: (id: number) => run(() => deleteNote({ data: { id } })),
  }
}
