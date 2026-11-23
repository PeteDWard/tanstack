import { EditorContent, useEditor, useEditorState, type JSONContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useEffect, useRef } from 'react'
import { updateNoteBody } from './endpoints/update-body'

const SAVE_DELAY_MS = 500

// A rich-text editor for one note's body. Saves to the database shortly after
// typing stops, and flushes any pending save when the editor unmounts.
export function NoteEditor({ id, body }: { id: number; body: JSONContent | null }) {
  const pending = useRef<JSONContent | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  function save() {
    clearTimeout(timer.current)
    if (!pending.current) return
    const content = pending.current
    pending.current = null
    void updateNoteBody({ data: { id, body: content } })
  }

  const editor = useEditor({
    extensions: [StarterKit],
    content: body ?? '',
    // The server can't render the editor, so wait for the browser to avoid a hydration mismatch.
    immediatelyRender: false,
    editorProps: { attributes: { class: 'note-editor', 'aria-label': 'Note body' } },
    onUpdate: ({ editor }) => {
      pending.current = editor.getJSON()
      clearTimeout(timer.current)
      timer.current = setTimeout(save, SAVE_DELAY_MS)
    },
  })

  useEffect(() => save, [])

  // Re-renders the toolbar only when the formatting at the cursor changes.
  const active = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive('bold') ?? false,
      italic: editor?.isActive('italic') ?? false,
      heading: editor?.isActive('heading') ?? false,
      bulletList: editor?.isActive('bulletList') ?? false,
      orderedList: editor?.isActive('orderedList') ?? false,
    }),
  })

  if (!editor || !active) return null

  const tools = [
    { label: 'B', title: 'Bold', name: 'bold' as const, run: () => editor.chain().focus().toggleBold().run() },
    { label: 'I', title: 'Italic', name: 'italic' as const, run: () => editor.chain().focus().toggleItalic().run() },
    { label: 'H', title: 'Heading', name: 'heading' as const, run: () => editor.chain().focus().toggleHeading({ level: 3 }).run() },
    { label: '•', title: 'Bullet list', name: 'bulletList' as const, run: () => editor.chain().focus().toggleBulletList().run() },
    { label: '1.', title: 'Numbered list', name: 'orderedList' as const, run: () => editor.chain().focus().toggleOrderedList().run() },
  ]

  return (
    <div className="note-body">
      <div className="toolbar" role="toolbar" aria-label="Formatting">
        {tools.map((tool) => (
          <button
            key={tool.name}
            type="button"
            title={tool.title}
            aria-pressed={active[tool.name]}
            // Keeps focus and the cursor in the editor, so typing continues after a click.
            onMouseDown={(event) => event.preventDefault()}
            onClick={tool.run}
          >
            {tool.label}
          </button>
        ))}
      </div>
      <EditorContent editor={editor} />
    </div>
  )
}
