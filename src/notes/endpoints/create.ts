import { createServerFn } from '@tanstack/react-start'
import { db } from '../../db/client.server'
import { notes } from '../../db/schema'

export const createNote = createServerFn({ method: 'POST' })
  .validator((input: { title: string }) => {
    const title = input.title?.trim()
    if (!title) throw new Error('Title is required')
    return { title }
  })
  .handler(async ({ data }) => {
    await db.insert(notes).values({ title: data.title })
  })
