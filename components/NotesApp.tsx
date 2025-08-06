'use client'

import { useState, useMemo, useEffect, useCallback } from 'react'
import Sidebar from './Sidebar'
import MainContent from './MainContent'
import TopBar from './TopBar'
// We'll define a simpler state interface directly here since there are type conflicts
interface AppNotesState {
  notes: Note[]
  folders: Folder[]
  selectedNoteId: string | null
  selectedFolderId: string | null
  searchQuery: string
  expandedFolders: string[]
}
import { useNotes } from '@/hooks/useNotes'
import { Database } from '@/types/database'

type Note = Database['public']['Tables']['notes']['Row']
type Folder = Database['public']['Tables']['folders']['Row']

export default function NotesApp() {
  const { notes, folders, loading: notesLoading, error, createNote, updateNote, deleteNote, searchNotes } = useNotes()
  
  const [state, setState] = useState<AppNotesState>({
    notes: [],
    folders: [],
    selectedNoteId: null,
    selectedFolderId: null,
    searchQuery: '',
    expandedFolders: ['notes', 'personal']
  })

  // Update state when data loads
  useEffect(() => {
    if (notes.length > 0) {
      setState(prev => ({
        ...prev,
        notes: notes,
        selectedNoteId: prev.selectedNoteId || notes[0]?.id || null
      }))
    }
  }, [notes])

  useEffect(() => {
    if (folders.length > 0) {
      setState(prev => ({
        ...prev,
        folders: folders
      }))
    }
  }, [folders])


  const filteredNotes = useMemo(() => {
    let filteredNotes = state.notes

    // Filter by folder
    if (state.selectedFolderId) {
      filteredNotes = filteredNotes.filter((note) => note.folder_id === state.selectedFolderId)
    }

    // Filter by search query
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase()
      filteredNotes = filteredNotes.filter((note) => 
        note.title.toLowerCase().includes(query) ||
        (note.content && note.content.toLowerCase().includes(query))
      )
    }

    return filteredNotes.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
  }, [state.notes, state.selectedFolderId, state.searchQuery])

  const selectedNote = state.notes.find((note) => note.id === state.selectedNoteId)

  const updateState = (updates: Partial<AppNotesState>) => {
    setState(prev => ({ ...prev, ...updates }))
  }

  const selectNote = useCallback((noteId: string) => {
    updateState({ selectedNoteId: noteId })
  }, [])

  const selectFolder = useCallback((folderId: string) => {
    const folderNotes = state.notes.filter((note) => note.folder_id === folderId)
    updateState({ 
      selectedFolderId: folderId,
      selectedNoteId: folderNotes[0]?.id || null
    })
  }, [state.notes])

  const toggleFolder = useCallback((folderId: string) => {
    const expanded = state.expandedFolders.includes(folderId)
    const newExpanded = expanded
      ? state.expandedFolders.filter(id => id !== folderId)
      : [...state.expandedFolders, folderId]
    
    updateState({ expandedFolders: newExpanded })
  }, [state.expandedFolders])

  const handleSearch = useCallback(async (query: string) => {
    updateState({ searchQuery: query })
    
    // Use Supabase search if query is not empty
    if (query && query.length > 2) {
      const results = await searchNotes(query)
      // Note: Search results have a different type, should be handled separately
      // For now we'll keep the original notes and let filtering handle it
    }
  }, [searchNotes])

  const handleCreateNote = useCallback(async () => {
    const title = 'New Note'
    const content = 'Start writing...'
    const newNote = await createNote(title, content, state.selectedFolderId || undefined)
    
    if (newNote) {
      updateState({ selectedNoteId: newNote.id })
    }
  }, [createNote, state.selectedFolderId])

  const handleUpdateNote = useCallback(async (noteId: string, updates: Partial<Note>) => {
    await updateNote(noteId, updates)
  }, [updateNote])

  const handleDeleteNote = useCallback(async (noteId: string) => {
    const success = await deleteNote(noteId)
    if (success) {
      const remainingNotes = state.notes.filter((n) => n.id !== noteId)
      updateState({ 
        selectedNoteId: remainingNotes[0]?.id || null 
      })
    }
  }, [deleteNote, state.notes])

  if (notesLoading) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  return (
    <>
      <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
        <TopBar 
          onSearch={handleSearch} 
          searchQuery={state.searchQuery}
          onNewNote={handleCreateNote}
        />
        
        <div className="flex flex-1 overflow-hidden">
          <Sidebar
            folders={state.folders}
            notes={filteredNotes}
            selectedFolderId={state.selectedFolderId}
            selectedNoteId={state.selectedNoteId}
            expandedFolders={state.expandedFolders}
            onSelectFolder={selectFolder}
            onSelectNote={selectNote}
            onToggleFolder={toggleFolder}
          />
          
          <MainContent
            note={selectedNote}
            notesCount={filteredNotes.length}
            onUpdateNote={handleUpdateNote}
            onDeleteNote={handleDeleteNote}
          />
        </div>
      </div>

      {error && (
        <div className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-2 rounded shadow">
          {error}
        </div>
      )}
    </>
  )
}