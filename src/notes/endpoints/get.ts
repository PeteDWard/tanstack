import { createServerFn } from '@tanstack/react-start'
import { desc } from 'drizzle-orm'
import { db } from '../../db/client.server'
import { notes } from '../../db/schema'

// Each file in endpoints/ is a server function. Its handler only runs on the
// server; calling it from the browser sends an HTTP request instead.
export const getNotes = createServerFn({ method: 'GET' }).handler(() =>
  db.select().from(notes).orderBy(desc(notes.createdAt), desc(notes.id)),
)
