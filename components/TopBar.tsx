'use client'

import { Search, Plus } from 'lucide-react'

interface TopBarProps {
  onSearch: (query: string) => void
  searchQuery: string
  onNewNote?: () => void
}

export default function TopBar({ onSearch, searchQuery, onNewNote }: TopBarProps) {
  return (
    <div className="h-12 bg-gray-100 border-b border-gray-200 flex items-center px-4 select-none">
      {/* macOS Traffic Lights */}
      <div className="flex items-center space-x-2 mr-6" role="group" aria-label="Window controls">
        <button 
          className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer"
          aria-label="Close window"
          title="Close window"
        ></button>
        <button 
          className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors cursor-pointer"
          aria-label="Minimize window"
          title="Minimize window"
        ></button>
        <button 
          className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors cursor-pointer"
          aria-label="Maximize window"
          title="Maximize window"
        ></button>
      </div>

      <div className="flex-1 flex items-center justify-between">
        {/* App Title */}
        <div className="flex items-center">
          <h1 className="text-sm font-medium text-gray-700 select-none">Notes</h1>
        </div>

        {/* Search Bar */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              className="w-64 pl-10 pr-4 py-1.5 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              aria-label="Search notes"
            />
          </div>
          
          {/* New Note Button */}
          {onNewNote && (
            <button
              onClick={onNewNote}
              className="p-1.5 hover:bg-gray-200 rounded transition-colors"
              title="New Note"
            >
              <Plus className="w-4 h-4 text-gray-600" />
            </button>
          )}
          
          {/* User Avatar */}
          <div 
            className="w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center"
            role="button"
            tabIndex={0}
            aria-label="User menu"
            title="User menu"
          >
            <span className="text-xs font-semibold text-white">N</span>
          </div>
        </div>
      </div>
    </div>
  )
}