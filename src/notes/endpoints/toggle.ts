import { createServerFn } from '@tanstack/react-start'
import { eq, not } from 'drizzle-orm'
import { db } from '../../db/client.server'
import { notes } from '../../db/schema'

export const toggleNote = createServerFn({ method: 'POST' })
  .validator((input: { id: number }) => input)
  .handler(async ({ data }) => {
    await db
      .update(notes)
      .set({ done: not(notes.done) })
      .where(eq(notes.id, data.id))
  })
