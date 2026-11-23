import { createServerFn } from '@tanstack/react-start'
import type { JSONContent } from '@tiptap/react'
import { eq } from 'drizzle-orm'
import { db } from '../../db/client.server'
import { notes } from '../../db/schema'

export const updateNoteBody = createServerFn({ method: 'POST' })
  .validator((input: { id: number; body: JSONContent }) => input)
  .handler(async ({ data }) => {
    await db.update(notes).set({ body: data.body }).where(eq(notes.id, data.id))
  })
