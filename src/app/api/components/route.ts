import { NextRequest, NextResponse } from 'next/server'
import { getComponents, createComponent, type ComponentInput } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || ''
  const status = searchParams.get('status') || ''

  try {
    const components = await getComponents({
      search: search || undefined,
      category: category || undefined,
      status: status || undefined,
    })
    return NextResponse.json(components)
  } catch (error) {
    console.error('Error fetching components:', error)
    return NextResponse.json({ error: 'Failed to fetch components' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as ComponentInput

    // Auto-generate slug from name if not provided
    let slug = body.slug || body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

    const component = await createComponent({
      name: body.name,
      slug,
      description: body.description || '',
      category: body.category || '',
      thumbnail_url: body.thumbnail_url || '',
      status: body.status || 'draft',
      html_content: body.html_content || '',
      css_content: body.css_content || '',
      js_content: body.js_content || '',
      height: body.height || 500,
    })

    return NextResponse.json(component, { status: 201 })
  } catch (error: any) {
    console.error('Error creating component:', error)
    if (error?.message?.includes('unique')) {
      return NextResponse.json({ error: 'Slug already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Failed to create component' }, { status: 500 })
  }
}
