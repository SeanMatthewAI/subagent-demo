'use client'

import { ChevronRight, ChevronDown, Search, Plus } from 'lucide-react'
import { Database } from '@/types/database'

type Note = Database['public']['Tables']['notes']['Row']
type Folder = Database['public']['Tables']['folders']['Row']
import { formatDistanceToNow } from 'date-fns'

interface SidebarProps {
  folders: Folder[]
  notes: Note[]
  selectedFolderId: string | null
  selectedNoteId: string | null
  expandedFolders: string[]
  onSelectFolder: (folderId: string) => void
  onSelectNote: (noteId: string) => void
  onToggleFolder: (folderId: string) => void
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
  const renderFolder = (folder: Folder, level = 0) => {
    const isExpanded = expandedFolders.includes(folder.id)
    const isSelected = selectedFolderId === folder.id
    const hasChildren = false // No children support in this basic implementation

    return (
      <div key={folder.id}>
        <button
          className={`flex items-center w-full text-left px-3 py-1.5 text-sm cursor-pointer transition-all duration-150 ${ 
            isSelected 
              ? 'bg-blue-500 text-white shadow-sm' 
              : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
          }`}
          style={{ paddingLeft: `${12 + level * 16}px` }}
          onClick={() => onSelectFolder(folder.id)}
          aria-pressed={isSelected}
          aria-label={`Select ${folder.name} folder`}
        >
          {hasChildren && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onToggleFolder(folder.id)
              }}
              className="mr-1.5 p-0.5 hover:bg-gray-600/50 rounded transition-colors"
            >
              {isExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          )}
          
          {folder.icon && (
            <span className="mr-2 text-sm">{folder.icon}</span>
          )}
          
          <span className="flex-1 truncate font-medium">{folder.name}</span>
          
          {folder.count !== undefined && (
            <span className="ml-2 px-1.5 py-0.5 text-xs bg-gray-600/80 text-gray-300 rounded-full font-medium">
              {folder.count}
            </span>
          )}
        </button>

        {/* No children rendering in this basic implementation */}
      </div>
    )
  }

  const formatTimeAgo = (date: string) => {
    const now = new Date()
    const noteDate = new Date(date)
    const diffInHours = Math.abs(now.getTime() - noteDate.getTime()) / (1000 * 60 * 60)
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return 'Today'
    if (diffInHours < 48) return 'Yesterday'
    
    return noteDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="w-80 bg-[#2a2a2a] border-r border-gray-700 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <h2 className="text-lg font-semibold text-white">Notes</h2>
            <ChevronDown className="w-4 h-4 text-gray-400 ml-1" />
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="p-1.5 hover:bg-gray-600/50 rounded transition-colors">
              <Search className="w-4 h-4 text-gray-400 hover:text-white" />
            </button>
            <button className="p-1.5 hover:bg-gray-600/50 rounded transition-colors">
              <Plus className="w-4 h-4 text-gray-400 hover:text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Folders Section */}
      <div className="flex-shrink-0 border-b border-gray-700">
        <div className="py-2">
          <nav className="space-y-0.5" role="navigation" aria-label="Folders">
            {folders.map(folder => renderFolder(folder))}
          </nav>
        </div>
      </div>

      {/* Recent Notes Section */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-3">
          <ul className="space-y-1" role="list" aria-label="Notes">
            {notes.map(note => (
              <li key={note.id}>
                <button
                  className={`w-full text-left p-3 rounded-lg cursor-pointer transition-all duration-150 ${
                    selectedNoteId === note.id
                      ? 'bg-blue-500 text-white shadow-sm'
                      : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                  }`}
                  onClick={() => onSelectNote(note.id)}
                  aria-pressed={selectedNoteId === note.id}
                  aria-label={`Select note: ${note.title}`}
                >
                <div className="flex items-start space-x-3">
                  {/* Thumbnail */}
                  <div className="w-10 h-10 bg-gray-600/50 rounded-lg flex-shrink-0 overflow-hidden">
                    {note.thumbnail ? (
                      <img 
                        src={note.thumbnail} 
                        alt={note.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-lg">{note.title.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate mb-1">
                      {note.title}
                    </h3>
                    <p className="text-xs opacity-75 line-clamp-2 leading-relaxed">
                      {(note.content || '').replace(/<[^>]*>/g, '').substring(0, 80)}...
                    </p>
                    <p className="text-xs opacity-60 mt-2 font-medium">
                      {formatTimeAgo(note.updated_at)}
                    </p>
                  </div>
                </div>
                </button>
              </li>
            ))}
            
            {notes.length === 0 && (
              <li className="text-center py-8 text-gray-500">
                <p className="text-sm">No notes found</p>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}