'use client'

import { useState, useEffect } from 'react'
import { Calendar, Clock, FileText, Bold, Italic, Link, Table, MoreHorizontal, Trash2, Save } from 'lucide-react'
import { formatDistanceToNow, format } from 'date-fns'
import { Database } from '@/types/database'

type Note = Database['public']['Tables']['notes']['Row']

interface MainContentProps {
  note: Note | null
  notesCount: number
  onUpdateNote?: (noteId: string, updates: Partial<Note>) => void
  onDeleteNote?: (noteId: string) => void
}

export default function MainContent({ note, notesCount, onUpdateNote, onDeleteNote }: MainContentProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')

  useEffect(() => {
    if (note) {
      setEditTitle(note.title || '')
      setEditContent(note.content || '')
      setIsEditing(false)
    }
  }, [note?.id])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey) {
        if (e.key === 's') {
          e.preventDefault()
          if (isEditing) {
            handleSave()
          }
        } else if (e.key === 'e') {
          e.preventDefault()
          if (!isEditing) {
            setIsEditing(true)
          }
        }
      }
      if (e.key === 'Escape' && isEditing) {
        setIsEditing(false)
        if (note) {
          setEditTitle(note.title || '')
          setEditContent(note.content || '')
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isEditing, note])

  const handleSave = () => {
    if (note && onUpdateNote) {
      onUpdateNote(note.id, {
        title: editTitle,
        content: editContent
      })
      setIsEditing(false)
    }
  }

  const handleDelete = () => {
    if (note && onDeleteNote && confirm('Are you sure you want to delete this note?')) {
      onDeleteNote(note.id)
    }
  }
  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-center text-gray-500 max-w-md">
          <FileText className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <h2 className="text-xl font-medium mb-2 text-gray-700">No Note Selected</h2>
          <p className="text-sm text-gray-500 leading-relaxed">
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
      {/* Note Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-8">
          {/* Note Title */}
          <div className="mb-6">
            {isEditing ? (
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="text-3xl font-bold text-gray-900 mb-3 leading-tight w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none"
              />
            ) : (
              <h1 className="text-3xl font-bold text-gray-900 mb-3 leading-tight">
                {note.title}
              </h1>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Created {format(new Date(note.created_at), 'MMM d, yyyy')}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>Updated {formatDistanceToNow(new Date(note.updated_at), { addSuffix: true })}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {isEditing ? (
                  <button
                    onClick={handleSave}
                    className="p-2 hover:bg-gray-100 rounded transition-colors"
                    title="Save"
                  >
                    <Save className="w-4 h-4 text-green-600" />
                  </button>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 hover:bg-gray-100 rounded transition-colors"
                    title="Edit"
                  >
                    <Bold className="w-4 h-4 text-gray-600" />
                  </button>
                )}
                <button
                  onClick={handleDelete}
                  className="p-2 hover:bg-gray-100 rounded transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Note Content */}
          <div className="prose prose-lg max-w-none">
            {isEditing ? (
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full min-h-[400px] p-4 border border-gray-300 rounded focus:border-blue-500 outline-none text-gray-800 leading-relaxed"
                placeholder="Start writing..."
              />
            ) : (
              <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                {note.content || 'No content yet...'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Toolbar */}
      <div className="flex-shrink-0 bg-gray-50 border-t border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {/* Formatting Tools */}
            <select className="text-sm border border-gray-300 rounded px-2 py-1 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Paragraph</option>
              <option>Heading 1</option>
              <option>Heading 2</option>
              <option>Heading 3</option>
            </select>
            
            <div className="w-px h-6 bg-gray-300 mx-2"></div>
            
            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Bold">
              <Bold className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Italic">
              <Italic className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Link">
              <Link className="w-4 h-4 text-gray-600" />
            </button>
            
            <div className="w-px h-6 bg-gray-300 mx-2"></div>
            
            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Insert Table">
              <Table className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="More Options">
              <MoreHorizontal className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <span>{(note.content || '').length} characters</span>
            <span>•</span>
            <span>Last saved {formatDistanceToNow(new Date(note.updated_at), { addSuffix: true })}</span>
          </div>
        </div>
      </div>
    </div>
  )
}