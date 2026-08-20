import { NextRequest, NextResponse } from 'next/server'
import { getComponent, updateComponent, deleteComponent } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const component = await getComponent(id)
    if (!component) {
      return NextResponse.json({ error: 'Component not found' }, { status: 404 })
    }
    return NextResponse.json(component)
  } catch (error) {
    console.error('Error fetching component:', error)
    return NextResponse.json({ error: 'Failed to fetch component' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const body = await request.json()

    // Check if component exists
    const existing = await getComponent(id)
    if (!existing) {
      return NextResponse.json({ error: 'Component not found' }, { status: 404 })
    }

    const component = await updateComponent(id, {
      name: body.name,
      slug: body.slug,
      description: body.description,
      category: body.category,
      thumbnail_url: body.thumbnail_url,
      status: body.status,
      html_content: body.html_content,
      css_content: body.css_content,
      js_content: body.js_content,
      height: body.height,
    })

    return NextResponse.json(component)
  } catch (error: any) {
    console.error('Error updating component:', error)
    if (error?.message?.includes('unique')) {
      return NextResponse.json({ error: 'Slug already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Failed to update component' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const existing = await getComponent(id)
    if (!existing) {
      return NextResponse.json({ error: 'Component not found' }, { status: 404 })
    }

    await deleteComponent(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting component:', error)
    return NextResponse.json({ error: 'Failed to delete component' }, { status: 500 })
  }
}
