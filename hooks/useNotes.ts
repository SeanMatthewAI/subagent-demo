import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/database'

type Note = Database['public']['Tables']['notes']['Row']
type Folder = Database['public']['Tables']['folders']['Row']

// Use a fixed user ID for anonymous access
const ANONYMOUS_USER_ID = '00000000-0000-0000-0000-000000000000'

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([])
  const [folders, setFolders] = useState<Folder[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchNotes()
    fetchFolders()
  }, [])

  const fetchNotes = async () => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', ANONYMOUS_USER_ID)
        .eq('is_deleted', false)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching notes:', error)
        throw error
      }
      setNotes(data || [])
      setError(null) // Clear any previous errors
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to fetch notes'
      console.error('fetchNotes error:', err)
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const fetchFolders = async () => {
    try {
      const { data, error } = await supabase
        .from('folders')
        .select('*')
        .eq('user_id', ANONYMOUS_USER_ID)
        .order('sort_order', { ascending: true })

      if (error) {
        console.error('Error fetching folders:', error)
        throw error
      }
      setFolders(data || [])
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to fetch folders'
      console.error('fetchFolders error:', err)
      setError(errorMessage)
    }
  }

  const createNote = async (title: string, content: string, folderId?: string) => {
    // Input validation
    if (!title || title.trim().length === 0) {
      setError('Note title cannot be empty')
      return null
    }
    
    try {
      const { data, error } = await supabase
        .from('notes')
        .insert({
          user_id: ANONYMOUS_USER_ID,
          title: title.trim(),
          content: content || '',
          folder_id: folderId || null
        })
        .select()
        .single()

      if (error) {
        console.error('Error creating note:', error)
        throw error
      }
      
      setNotes([data, ...notes])
      setError(null) // Clear any previous errors
      return data
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to create note'
      console.error('createNote error:', err)
      setError(errorMessage)
      return null
    }
  }

  const updateNote = async (id: string, updates: Partial<Note>) => {
    // Input validation
    if (!id || typeof id !== 'string') {
      setError('Invalid note ID')
      return null
    }
    
    if (updates.title !== undefined && (!updates.title || updates.title.trim().length === 0)) {
      setError('Note title cannot be empty')
      return null
    }
    
    try {
      // Sanitize updates
      const sanitizedUpdates = {
        ...updates,
        title: updates.title ? updates.title.trim() : updates.title,
        updated_at: new Date().toISOString()
      }
      
      const { data, error } = await supabase
        .from('notes')
        .update(sanitizedUpdates)
        .eq('id', id)
        .eq('user_id', ANONYMOUS_USER_ID)
        .select()
        .single()

      if (error) {
        console.error('Error updating note:', error)
        throw error
      }
      
      setNotes(notes.map(n => n.id === id ? data : n))
      setError(null) // Clear any previous errors
      return data
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to update note'
      console.error('updateNote error:', err)
      setError(errorMessage)
      return null
    }
  }

  const deleteNote = async (id: string) => {
    // Input validation
    if (!id || typeof id !== 'string') {
      setError('Invalid note ID')
      return false
    }
    
    try {
      const { error } = await supabase
        .from('notes')
        .update({ 
          is_deleted: true, 
          deleted_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .eq('user_id', ANONYMOUS_USER_ID)

      if (error) {
        console.error('Error deleting note:', error)
        throw error
      }
      
      setNotes(notes.filter(n => n.id !== id))
      setError(null) // Clear any previous errors
      return true
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to delete note'
      console.error('deleteNote error:', err)
      setError(errorMessage)
      return false
    }
  }

  const searchNotes = async (query: string) => {
    // Input validation
    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return []
    }
    
    try {
      const { data, error } = await supabase
        .rpc('search_notes', {
          search_query: query.trim(),
          user_uuid: ANONYMOUS_USER_ID
        })

      if (error) {
        console.error('Error searching notes:', error)
        throw error
      }
      return data || []
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to search notes'
      console.error('searchNotes error:', err)
      setError(errorMessage)
      return []
    }
  }

  return {
    notes,
    folders,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    searchNotes,
    refetch: fetchNotes
  }
}