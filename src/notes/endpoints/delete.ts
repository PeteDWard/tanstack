import { createServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'
import { db } from '../../db/client.server'
import { notes } from '../../db/schema'

export const deleteNote = createServerFn({ method: 'POST' })
  .validator((input: { id: number }) => input)
  .handler(async ({ data }) => {
    await db.delete(notes).where(eq(notes.id, data.id))
  })
