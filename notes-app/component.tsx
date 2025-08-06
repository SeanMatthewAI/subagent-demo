<Thinking>
This is a comprehensive request for a macOS-style notes application. Let me break down the requirements:

1. **Layout Structure:**
   - Left sidebar (300px width)
   - Dark theme (#2a2a2a)
   - Main content area
   - Top bar with macOS traffic lights

2. **Sidebar Features:**
   - Folder tree navigation with expandable folders
   - Notes folder with subfolders (Untagged, Todo, Today, Locked, Archive, Trash)
   - Personal folder with count badge
   - Recent notes list with thumbnails and timestamps

3. **Main Content:**
   - Note display with rich text
   - Data table support
   - Search functionality

4. **Technical Requirements:**
   - React with TypeScript
   - Tailwind CSS
   - Responsive design
   - Smooth transitions
   - Production-ready with proper state management

I'll need to create:
1. Main App component with layout
2. Sidebar component with folder tree
3. Note content area
4. Search functionality
5. State management using React hooks
6. Mock data for demonstration
7. Proper TypeScript interfaces

Let me structure this as a complete application with multiple components for maintainability.
</Thinking>

I'll create a modern macOS-style notes application with all the features you requested. This will be a production-ready implementation with proper state management and responsive design.

<CodeProject>
<file path="app/page.tsx">
import NotesApp from '@/components/NotesApp'

export default function Home() {
  return <NotesApp />
}
</file>

<file path="components/NotesApp.tsx">
'use client'

import { useState, useMemo } from 'react'
import Sidebar from './Sidebar'
import MainContent from './MainContent'
import TopBar from './TopBar'
import { Note, Folder, NotesState } from '@/types/notes'
import { mockNotes, mockFolders } from '@/data/mockData'

export default function NotesApp() {
  const [state, setState] = useState<NotesState>({
    notes: mockNotes,
    folders: mockFolders,
    selectedNoteId: mockNotes[0]?.id || null,
    selectedFolderId: 'untagged',
    searchQuery: '',
    expandedFolders: ['notes', 'personal']
  })

  const filteredNotes = useMemo(() => {
    let notes = state.notes

    // Filter by folder
    if (state.selectedFolderId) {
      notes = notes.filter(note => note.folderId === state.selectedFolderId)
    }

    // Filter by search query
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase()
      notes = notes.filter(note => 
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
      )
    }

    return notes.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
  }, [state.notes, state.selectedFolderId, state.searchQuery])

  const selectedNote = state.notes.find(note => note.id === state.selectedNoteId)

  const updateState = (updates: Partial<NotesState>) => {
    setState(prev => ({ ...prev, ...updates }))
  }

  const selectNote = (noteId: string) => {
    updateState({ selectedNoteId: noteId })
  }

  const selectFolder = (folderId: string) => {
    updateState({ 
      selectedFolderId: folderId,
      selectedNoteId: filteredNotes[0]?.id || null
    })
  }

  const toggleFolder = (folderId: string) => {
    const expanded = state.expandedFolders.includes(folderId)
    const newExpanded = expanded
      ? state.expandedFolders.filter(id => id !== folderId)
      : [...state.expandedFolders, folderId]
    
    updateState({ expandedFolders: newExpanded })
  }

  const handleSearch = (query: string) => {
    updateState({ searchQuery: query })
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      <TopBar onSearch={handleSearch} searchQuery={state.searchQuery} />
      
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
        />
      </div>
    </div>
  )
}
</file>

<file path="components/TopBar.tsx">
'use client'

import { Search } from 'lucide-react'

interface TopBarProps {
  onSearch: (query: string) => void
  searchQuery: string
}

export default function TopBar({ onSearch, searchQuery }: TopBarProps) {
  return (
    <div className="h-12 bg-gray-100 border-b border-gray-200 flex items-center px-4 select-none">
      {/* macOS Traffic Lights */}
      <div className="flex items-center space-x-2 mr-4">
        <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors cursor-pointer"></div>
        <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors cursor-pointer"></div>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-1.5 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  )
}
</file>

<file path="components/Sidebar.tsx">
'use client'

import { ChevronRight, ChevronDown, Folder, FileText, Clock, Lock, Archive, Trash, Hash } from 'lucide-react'
import { Folder as FolderType, Note } from '@/types/notes'
import { formatDistanceToNow } from 'date-fns'

interface SidebarProps {
  folders: FolderType[]
  notes: Note[]
  selectedFolderId: string | null
  selectedNoteId: string | null
  expandedFolders: string[]
  onSelectFolder: (folderId: string) => void
  onSelectNote: (noteId: string) => void
  onToggleFolder: (folderId: string) => void
}

const folderIcons: Record<string, any> = {
  untagged: Hash,
  todo: FileText,
  today: Clock,
  locked: Lock,
  archive: Archive,
  trash: Trash,
  default: Folder
}

export default function Sidebar({
  folders,
  notes,
  selectedFolderId,
  selectedNoteId,
  expandedFolders,
  onSelectFolder,
  onSelectNote,
  onToggleFolder
}: SidebarProps) {
  const renderFolder = (folder: FolderType, level = 0) => {
    const isExpanded = expandedFolders.includes(folder.id)
    const isSelected = selectedFolderId === folder.id
    const hasChildren = folder.children && folder.children.length > 0
    const Icon = folderIcons[folder.id] || folderIcons.default

    return (
      <div key={folder.id}>
        <div
          className={`flex items-center px-3 py-1.5 text-sm cursor-pointer transition-colors ${
            isSelected 
              ? 'bg-blue-500 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
          style={{ paddingLeft: `${12 + level * 16}px` }}
          onClick={() => onSelectFolder(folder.id)}
        >
          {hasChildren && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onToggleFolder(folder.id)
              }}
              className="mr-1 p-0.5 hover:bg-gray-600 rounded"
            >
              {isExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          )}
          
          <Icon className="w-4 h-4 mr-2 flex-shrink-0" />
          <span className="flex-1 truncate">{folder.name}</span>
          
          {folder.count !== undefined && (
            <span className="ml-2 px-1.5 py-0.5 text-xs bg-gray-600 text-gray-300 rounded-full">
              {folder.count}
            </span>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div>
            {folder.children!.map(child => renderFolder(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="w-80 bg-[#2a2a2a] border-r border-gray-700 flex flex-col overflow-hidden">
      {/* Folders Section */}
      <div className="flex-shrink-0 border-b border-gray-700">
        <div className="p-3">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Folders
          </h2>
          <div className="space-y-0.5">
            {folders.map(folder => renderFolder(folder))}
          </div>
        </div>
      </div>

      {/* Recent Notes Section */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-3">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Recent Notes ({notes.length})
          </h2>
          <div className="space-y-1">
            {notes.map(note => (
              <div
                key={note.id}
                className={`p-2 rounded cursor-pointer transition-colors ${
                  selectedNoteId === note.id
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
                onClick={() => onSelectNote(note.id)}
              >
                <div className="flex items-start space-x-2">
                  {/* Thumbnail */}
                  <div className="w-8 h-8 bg-gray-600 rounded flex-shrink-0 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-gray-400" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">
                      {note.title}
                    </h3>
                    <p className="text-xs opacity-75 truncate mt-0.5">
                      {note.content.replace(/<[^>]*>/g, '').substring(0, 50)}...
                    </p>
                    <p className="text-xs opacity-60 mt-1">
                      {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
</file>

<file path="components/MainContent.tsx">
'use client'

import { Note } from '@/types/notes'
import { Calendar, Clock, FileText } from 'lucide-react'
import { formatDistanceToNow, format } from 'date-fns'

interface MainContentProps {
  note: Note | undefined
  notesCount: number
}

export default function MainContent({ note, notesCount }: MainContentProps) {
  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-center text-gray-500">
          <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <h2 className="text-xl font-medium mb-2">No Note Selected</h2>
          <p className="text-sm">
            {notesCount > 0 
              ? 'Select a note from the sidebar to view its content'
              : 'No notes found. Try adjusting your search or folder selection.'
            }
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-white overflow-hidden flex flex-col">
      {/* Note Header */}
      <div className="border-b border-gray-200 p-6 bg-gray-50">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {note.title}
        </h1>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>Created {format(new Date(note.createdAt), 'MMM d, yyyy')}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>Updated {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}</span>
          </div>
        </div>
      </div>

      {/* Note Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto">
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: note.content }}
          />
          
          {/* Data Table Example */}
          {note.id === '1' && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">Project Status</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-