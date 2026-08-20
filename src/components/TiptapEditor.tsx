'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useState } from 'react'
import { ComponentEmbed } from './ComponentEmbed'

const MenuBar = ({ editor }: { editor: ReturnType<typeof useEditor> }) => {
  const [showInsertModal, setShowInsertModal] = useState(false)

  if (!editor) return null

  return (
    <>
      <div className="flex flex-wrap items-center gap-1 rounded-t-xl border border-gray-200 bg-gray-50 px-3 py-2">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`rounded px-2 py-1 text-sm font-medium transition-colors ${
            editor.isActive('bold') ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          B
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`rounded px-2 py-1 text-sm font-medium italic transition-colors ${
            editor.isActive('italic') ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          I
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={`rounded px-2 py-1 text-sm font-mono transition-colors ${
            editor.isActive('code') ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          Code
        </button>

        <div className="mx-2 h-5 w-px bg-gray-300" />

        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`rounded px-2 py-1 text-sm font-medium transition-colors ${
            editor.isActive('heading', { level: 1 }) ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          H1
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`rounded px-2 py-1 text-sm font-medium transition-colors ${
            editor.isActive('heading', { level: 2 }) ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          H2
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`rounded px-2 py-1 text-sm font-medium transition-colors ${
            editor.isActive('heading', { level: 3 }) ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          H3
        </button>

        <div className="mx-2 h-5 w-px bg-gray-300" />

        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`rounded px-2 py-1 text-sm transition-colors ${
            editor.isActive('bulletList') ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          • List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`rounded px-2 py-1 text-sm transition-colors ${
            editor.isActive('orderedList') ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          1. List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`rounded px-2 py-1 text-sm transition-colors ${
            editor.isActive('blockquote') ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-200'
          }`}
        >
          Quote
        </button>

        <div className="mx-2 h-5 w-px bg-gray-300" />

        <button
          onClick={() => setShowInsertModal(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 transition-colors"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
          </svg>
          Insert Component
        </button>
      </div>

      {/* Insert Component Modal */}
      {showInsertModal && (
        <InsertComponentModal
          editor={editor}
          onClose={() => setShowInsertModal(false)}
        />
      )}
    </>
  )
}

function InsertComponentModal({
  editor,
  onClose,
}: {
  editor: ReturnType<typeof useEditor>
  onClose: () => void
}) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [height, setHeight] = useState(500)
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(false)

  const handleInsert = () => {
    setError('')

    if (!url.trim()) {
      setError('Please enter a component URL')
      return
    }

    // Validate URL format
    let cleanUrl = url.trim()
    if (!cleanUrl.startsWith('http')) {
      // Try to make it a relative URL
      if (cleanUrl.startsWith('/c/')) {
        // Leave as relative
      } else {
        setError('Please enter a valid URL or relative path starting with /c/')
        return
      }
    }

    editor?.chain().focus().insertComponentEmbed({
      src: cleanUrl,
      title: title || 'Embedded Component',
      height,
    }).run()

    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Insert Component</h3>
          <button onClick={onClose} className="rounded-lg p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Component URL *</label>
            <input
              type="text"
              value={url}
              onChange={(e) => { setUrl(e.target.value); setError('') }}
              placeholder="https://components.example.com/c/pricing-card or /c/pricing-card"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Pricing Card"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Height (px)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(parseInt(e.target.value) || 500)}
              min={100}
              max={2000}
              className="w-32 rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Preview toggle */}
          <div>
            <button
              type="button"
              onClick={() => setPreview(!preview)}
              className="text-sm text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
            >
              {preview ? 'Hide' : 'Show'} Preview
            </button>
            {preview && url && (
              <div className="mt-3 rounded-lg border border-gray-200 overflow-hidden">
                <iframe
                  src={url}
                  className="w-full bg-white"
                  style={{ height: `${Math.min(height, 400)}px`, border: 0 }}
                  title="Preview"
                />
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleInsert}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Insert
          </button>
        </div>
      </div>
    </div>
  )
}

export default function TiptapEditor() {
  const [content, setContent] = useState(`
    <h2>Welcome to the Component Embed Editor</h2>
    <p>This editor supports embedding interactive components from your Component Resource Library.</p>
    <p>Click <strong>Insert Component</strong> in the toolbar above to embed a component using its public URL.</p>
    <p>The component will be rendered as an isolated iframe, keeping its CSS and JavaScript separate from this page.</p>
    <div data-component-embed="" class="component-embed-wrapper" style="margin: 20px 0;">
      <iframe src="/c/pricing-card" title="Pricing Card" width="100%" height="500" style="border:0; display:block; width:100%; border-radius: 12px;" allow="clipboard-write"></iframe>
      <div class="component-embed-url" style="font-size:12px; color:#999; margin-top:4px; font-family:monospace;">/c/pricing-card</div>
    </div>
    <p>You can add text, images, and other content around embedded components. The components remain fully interactive inside their iframes.</p>
  `)

  const editor = useEditor({
    extensions: [
      StarterKit,
      ComponentEmbed,
    ],
    content,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[300px] p-6',
      },
    },
  })

  const exportHtml = () => {
    const blob = new Blob([`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Component Embed Export</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; color: #333; }
    .component-embed-wrapper { margin: 24px 0; }
    .component-embed-url { font-size: 12px; color: #999; font-family: monospace; }
    iframe { border: 0; display: block; width: 100%; border-radius: 12px; }
  </style>
</head>
<body>
${content}
</body>
</html>
    `.trim()], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'export.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyHtml = () => {
    navigator.clipboard.writeText(content)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Tiptap Editor</h1>
        <p className="mt-2 text-gray-600">
          Write content and embed interactive components using their public URLs.
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm">
        <MenuBar editor={editor} />
        <EditorContent editor={editor} />
      </div>

      {/* Actions */}
      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={exportHtml}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
          Export HTML
        </button>
        <button
          onClick={copyHtml}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
          </svg>
          Copy HTML
        </button>
      </div>

      {/* Preview of HTML */}
      <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">HTML Output</h3>
        <pre className="rounded-lg bg-gray-50 border border-gray-200 p-4 text-xs text-gray-700 overflow-x-auto max-h-64 overflow-y-auto">
          {content}
        </pre>
      </div>
    </div>
  )
}
