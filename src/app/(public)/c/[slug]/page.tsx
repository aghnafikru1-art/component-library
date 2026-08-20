import { getDb, type Component } from '@/lib/db'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const db = getDb()
  const component = db.prepare('SELECT name, description FROM components WHERE slug = ? AND status = ?').get(slug, 'published') as { name: string; description: string } | undefined

  if (!component) return { title: 'Component Not Found' }

  return {
    title: component.name,
    description: component.description,
  }
}

export default async function PublicComponentPage({ params }: Props) {
  const { slug } = await params
  const db = getDb()
  const component = db.prepare('SELECT * FROM components WHERE slug = ? AND status = ?').get(slug, 'published') as Component | undefined

  if (!component) {
    notFound()
  }

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style dangerouslySetInnerHTML={{ __html: `
          *, *::before, *::after {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          html, body {
            width: 100%;
            min-height: 100vh;
            overflow-x: hidden;
          }
          body {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          ${component.css_content}
        ` }} />
      </head>
      <body>
        <div dangerouslySetInnerHTML={{ __html: component.html_content }} />
        <script dangerouslySetInnerHTML={{ __html: component.js_content || '' }} />
        <script dangerouslySetInnerHTML={{ __html: `
          // Auto-resize iframe if embedded
          if (window.parent !== window) {
            const observer = new ResizeObserver((entries) => {
              for (const entry of entries) {
                window.parent.postMessage({
                  type: 'component-resize',
                  height: entry.contentRect.height
                }, '*');
              }
            });
            observer.observe(document.body);
          }
        ` }} />
      </body>
    </html>
  )
}
