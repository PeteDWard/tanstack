import { createFileRoute } from '@tanstack/react-router'
import { getNotes } from '../notes/endpoints/get'
import { NotesView } from '../notes/view'

// Routes stay thin: load the data, then hand it to the feature's view.
export const Route = createFileRoute('/')({
  // Runs on the server for the first page load, then over HTTP after that.
  loader: () => getNotes(),
  component: NotesRoute,
})

function NotesRoute() {
  return <NotesView notes={Route.useLoaderData()} />
}
