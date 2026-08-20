import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

let supabase: SupabaseClient | null = null

export function getSupabase(): SupabaseClient {
  if (!supabase) {
    supabase = createClient(supabaseUrl, supabaseAnonKey)
  }
  return supabase
}

export interface Component {
  id: string
  name: string
  slug: string
  description: string
  category: string
  thumbnail_url: string
  status: 'draft' | 'published'
  html_content: string
  css_content: string
  js_content: string
  height: number
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  sort_order: number
  created_at: string
}

export type ComponentInput = Omit<Component, 'id' | 'created_at' | 'updated_at'>

// Generate a unique ID
export function generateId(prefix: string = 'comp'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Component operations
export async function getComponents(filters?: {
  search?: string
  category?: string
  status?: string
}): Promise<Component[]> {
  const supabase = getSupabase()
  let query = supabase
    .from('components')
    .select('*')
    .order('updated_at', { ascending: false })

  if (filters?.search) {
    query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`)
  }
  if (filters?.category && filters.category !== 'All') {
    query = query.eq('category', filters.category)
  }
  if (filters?.status && filters.status !== 'all') {
    query = query.eq('status', filters.status)
  }

  const { data, error } = await query
  if (error) throw error
  return data || []
}

export async function getComponent(id: string): Promise<Component | null> {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('components')
    .select('*')
    .eq('id', id)
    .single()

  if (error) return null
  return data
}

export async function getComponentBySlug(slug: string): Promise<Component | null> {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('components')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single()

  if (error) return null
  return data
}

export async function createComponent(input: ComponentInput): Promise<Component> {
  const supabase = getSupabase()
  const id = generateId('comp')
  const now = new Date().toISOString()

  const { data, error } = await supabase
    .from('components')
    .insert({
      id,
      ...input,
      created_at: now,
      updated_at: now,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateComponent(id: string, input: Partial<ComponentInput>): Promise<Component> {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('components')
    .update({
      ...input,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteComponent(id: string): Promise<void> {
  const supabase = getSupabase()
  const { error } = await supabase
    .from('components')
    .delete()
    .eq('id', id)

  if (error) throw error
}

// Category operations
export async function getCategories(): Promise<Category[]> {
  const supabase = getSupabase()
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) throw error
  return data || []
}

export async function createCategory(name: string): Promise<Category> {
  const supabase = getSupabase()
  const id = generateId('cat')
  const now = new Date().toISOString()

  // Get max sort order
  const { data: existing } = await supabase
    .from('categories')
    .select('sort_order')
    .order('sort_order', { ascending: false })
    .limit(1)

  const maxOrder = existing && existing.length > 0 ? existing[0].sort_order + 1 : 1

  const { data, error } = await supabase
    .from('categories')
    .insert({
      id,
      name,
      sort_order: maxOrder,
      created_at: now,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteCategory(id: string): Promise<void> {
  const supabase = getSupabase()
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id)

  if (error) throw error
}
