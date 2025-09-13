import { createClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

type Tables = Database['public']['Tables']
type Collection = Tables['collections']['Row']
type Item = Tables['items']['Row']
type Profile = Tables['profiles']['Row']

// Helper functions for common database operations

export const getCollectionsByUser = async (userId: string): Promise<Collection[]> => {
	const { data, error } = await supabase
		.from('collections')
		.select('*')
		.eq('user_id', userId)
		.order('created_at', { ascending: false })

	if (error) throw error
	return data || []
}

export const getItemsByCollection = async (collectionId: string): Promise<Item[]> => {
	const { data, error } = await supabase
		.from('items')
		.select('*')
		.eq('collection_id', collectionId)
		.order('created_at', { ascending: false })

	if (error) throw error
	return data || []
}

export const getProfile = async (userId: string): Promise<Profile | null> => {
	const { data, error } = await supabase
		.from('profiles')
		.select('*')
		.eq('id', userId)
		.single()

	if (error) {
		if (error.code === 'PGRST116') return null // Not found
		throw error
	}
	return data
}

export const createCollection = async (
	collection: Omit<Collection, 'id' | 'created_at' | 'updated_at'>
): Promise<Collection> => {
	const { data, error } = await supabase
		.from('collections')
		.insert(collection)
		.select()
		.single()

	if (error) throw error
	return data
}

export const updateCollection = async (
	id: string,
	updates: Partial<Omit<Collection, 'id' | 'created_at' | 'updated_at'>>
): Promise<Collection> => {
	const { data, error } = await supabase
		.from('collections')
		.update(updates)
		.eq('id', id)
		.select()
		.single()

	if (error) throw error
	return data
}

export const deleteCollection = async (id: string): Promise<void> => {
	const { error } = await supabase
		.from('collections')
		.delete()
		.eq('id', id)

	if (error) throw error
}

export const createItem = async (
	item: Omit<Item, 'id' | 'created_at' | 'updated_at'>
): Promise<Item> => {
	const { data, error } = await supabase
		.from('items')
		.insert(item)
		.select()
		.single()

	if (error) throw error
	return data
}

export const updateItem = async (
	id: string,
	updates: Partial<Omit<Item, 'id' | 'created_at' | 'updated_at'>>
): Promise<Item> => {
	const { data, error } = await supabase
		.from('items')
		.update(updates)
		.eq('id', id)
		.select()
		.single()

	if (error) throw error
	return data
}

export const deleteItem = async (id: string): Promise<void> => {
	const { error } = await supabase
		.from('items')
		.delete()
		.eq('id', id)

	if (error) throw error
}
