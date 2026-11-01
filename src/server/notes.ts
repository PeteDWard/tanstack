import { createServerFn } from '@tanstack/react-start'
import { desc, eq, not } from 'drizzle-orm'
import { db } from '../db/client.server'
import { notes } from '../db/schema'

// Each server function runs only on the server. Client code that calls one
// sends an HTTP request, so the database code never reaches the browser.

export const listNotes = createServerFn({ method: 'GET' }).handler(() =>
  db.select().from(notes).orderBy(desc(notes.createdAt), desc(notes.id)),
)

export const addNote = createServerFn({ method: 'POST' })
  .validator((input: { title: string }) => {
    const title = input.title?.trim()
    if (!title) throw new Error('Title is required')
    return { title }
  })
  .handler(async ({ data }) => {
    await db.insert(notes).values({ title: data.title })
  })

export const toggleNote = createServerFn({ method: 'POST' })
  .validator((input: { id: number }) => input)
  .handler(async ({ data }) => {
    await db
      .update(notes)
      .set({ done: not(notes.done) })
      .where(eq(notes.id, data.id))
  })

export const deleteNote = createServerFn({ method: 'POST' })
  .validator((input: { id: number }) => input)
  .handler(async ({ data }) => {
    await db.delete(notes).where(eq(notes.id, data.id))
  })
