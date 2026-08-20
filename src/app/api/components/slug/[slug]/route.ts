import { NextRequest, NextResponse } from 'next/server'
import { getComponentBySlug } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params

  try {
    const component = await getComponentBySlug(slug)
    if (!component) {
      return NextResponse.json({ error: 'Component not found' }, { status: 404 })
    }
    return NextResponse.json(component)
  } catch (error) {
    console.error('Error fetching component:', error)
    return NextResponse.json({ error: 'Failed to fetch component' }, { status: 500 })
  }
}
