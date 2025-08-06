import React, { useState, useMemo } from 'react';
import { 
  ChevronDownIcon, 
  ChevronRightIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  BoldIcon,
  ItalicIcon,
  LinkIcon,
  TableCellsIcon,
  Bars3Icon
} from '@heroicons/react/24/outline';

interface Note {
  id: string;
  title: string;
  content: string;
  preview: string;
  image?: string;
  timestamp: string;
  tags: string[];
  emoji: string;
}

interface Folder {
  id: string;
  name: string;
  emoji: string;
  count?: number;
  expanded: boolean;
  items?: FolderItem[];
}

interface FolderItem {
  id: string;
  name: string;
  emoji: string;
  count?: number;
}

const NotesApp: React.FC = () => {
  const [selectedNote, setSelectedNote] = useState<string>('polar-bears');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [folders, setFolders] = useState<Folder[]>([
    {
      id: 'notes',
      name: 'Notes',
      emoji: '📝',
      expanded: true,
      items: [
        { id: 'untagged', name: 'Untagged', emoji: '📄' },
        { id: 'todo', name: 'Todo', emoji: '✓' },
        { id: 'today', name: 'Today', emoji: '📅' },
        { id: 'locked', name: 'Locked', emoji: '🔒' },
        { id: 'archive', name: 'Archive', emoji: '📦' },
        { id: 'trash', name: 'Trash', emoji: '🗑️' }
      ]
    },
    {
      id: 'personal',
      name: 'Personal',
      emoji: '👤',
      count: 2,
      expanded: true,
      items: [
        { id: 'bear', name: 'bear', emoji: '🐻' },
        { id: 'family', name: 'family', emoji: '👨‍👩‍👧‍👦' },
        { id: 'health', name: 'health', emoji: '💪' },
        { id: 'blog-post', name: 'blog post', emoji: '📝' },
        { id: 'code', name: 'code', emoji: '💻' },
        { id: 'recipe', name: 'recipe', emoji: '🍳' },
        { id: 'science', name: 'science', emoji: '🔬' },
        { id: 'study', name: 'study', emoji: '📚' },
        { id: 'travel', name: 'travel', emoji: '✈️' }
      ]
    }
  ]);

  const notes: Note[] = [
    {
      id: 'polar-bears',
      title: '🐻 Polar Bears',
      emoji: '🐻',
      content: `The largest #bear in the world and the Arctic's top predator, polar bears are a powerful symbol of the **strength** and **endurance** of the **Arctic**.

Polar bears are magnificent creatures that have adapted perfectly to life in one of Earth's most challenging environments. Their white fur provides excellent camouflage against the ice and snow, while their large paws act like snowshoes, distributing their weight as they walk across thin ice.

These incredible animals are excellent swimmers and can travel vast distances in search of food. Their primary diet consists of seals, which they hunt by waiting patiently at breathing holes in the ice.`,
      preview: 'The largest bear in the world and the Arctic\'s top predator, polar bears are a powerful symbol...',
      image: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=800&h=400&fit=crop',
      timestamp: 'Yesterday',
      tags: ['bear', 'Arctic', 'wildlife']
    },
    {
      id: 'green-friends',
      title: '🌱 My green friends',
      emoji: '🌱',
      content: 'Plant tracker and care guide for my indoor garden collection.',
      preview: 'Plant tracker and care guide for my indoor garden collection.',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop',
      timestamp: 'Just now',
      tags: ['plants', 'care', 'indoor']
    },
    {
      id: 'coding-swift',
      title: 'Coding 101 - Swift',
      emoji: '💻',
      content: 'Swift programming fundamentals and best practices.',
      preview: 'Swift programming fundamentals and best practices.',
      timestamp: 'July 10',
      tags: ['code', 'swift', 'programming']
    },
    {
      id: 'pizza-recipe',
      title: 'Homemade Pizza Recipe',
      emoji: '🍕',
      content: 'The perfect homemade pizza dough and topping combinations.',
      preview: 'The perfect homemade pizza dough and topping combinations.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&fit=crop',
      timestamp: 'July 8',
      tags: ['recipe', 'cooking', 'italian']
    }
  ];

  const toggleFolder = (folderId: string) => {
    setFolders(folders.map(folder => 
      folder.id === folderId 
        ? { ...folder, expanded: !folder.expanded }
        : folder
    ));
  };

  const filteredNotes = useMemo(() => {
    if (!searchQuery) return notes;
    return notes.filter(note => 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  const currentNote = notes.find(note => note.id === selectedNote);

  const renderContent = (content: string) => {
    return content.split('\n').map((paragraph, index) => {
      if (!paragraph.trim()) return <br key={index} />;
      
      // Replace **text** with bold
      let formattedText = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      // Replace #text with hashtags
      formattedText = formattedText.replace(/#(\w+)/g, '<span class="text-blue-600 font-medium">#$1</span>');
      
      return (
        <p key={index} className="mb-4 text-gray-700 leading-relaxed" 
           dangerouslySetInnerHTML={{ __html: formattedText }} />
      );
    });
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-16'} bg-gray-800 text-white transition-all duration-300 flex flex-col rounded-tl-2xl`}>
        {/* Header */}
        <div className="p-4 border-b border-gray-700">
          {sidebarOpen ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-semibold">Notes</h1>
                <ChevronDownIcon className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex items-center space-x-3">
                <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white" />
                <PlusIcon className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white" />
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                  BJU
                </div>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <Bars3Icon 
                className="w-6 h-6 text-gray-400 cursor-pointer hover:text-white"
                onClick={() => setSidebarOpen(true)}
              />
            </div>
          )}
        </div>

        {sidebarOpen && (
          <>
            {/* Search */}
            <div className="p-4">
              <div className="relative">
                <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search notes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Folders */}
            <div className="flex-1 overflow-y-auto">
              {folders.map((folder) => (
                <div key={folder.id} className="mb-2">
                  <div 
                    className="flex items-center justify-between px-4 py-2 hover:bg-gray-700 cursor-pointer"
                    onClick={() => toggleFolder(folder.id)}
                  >
                    <div className="flex items-center space-x-2">
                      {folder.expanded ? (
                        <ChevronDownIcon className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronRightIcon className="w-4 h-4 text-gray-400" />
                      )}
                      <span className="text-sm font-medium">{folder.name}</span>
                    </div>
                    {folder.count && (
                      <span className="bg-gray-600 text-xs px-2 py-1 rounded-full">
                        {folder.count}
                      </span>
                    )}
                  </div>
                  
                  {folder.expanded && folder.items && (
                    <div className="ml-6 space-y-1">
                      {folder.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between px-3 py-1 hover:bg-gray-700 cursor-pointer rounded">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{item.emoji}</span>
                            <span className="text-sm text-gray-300">{item.name}</span>
                          </div>
                          {item.count && (
                            <span className="text-xs text-gray-400">{item.count}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Recent Notes */}
              <div className="mt-6">
                <h3 className="px-4 py-2 text-sm font-medium text-gray-400 uppercase tracking-wide">Recent</h3>
                <div className="space-y-1">
                  {filteredNotes.map((note) => (
                    <div
                      key={note.id}
                      className={`px-4 py-3 cursor-pointer hover:bg-gray-700 ${
                        selectedNote === note.id ? 'bg-gray-700 border-r-2 border-blue-500' : ''
                      }`}
                      onClick={() => setSelectedNote(note.id)}
                    >
                      <div className="flex space-x-3">
                        {note.image ? (
                          <img 
                            src={note.image} 
                            alt={note.title}
                            className="w-10 h-10 rounded object-cover flex-shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-gray-600 rounded flex items-center justify-center flex-shrink-0">
                            <span className="text-lg">{note.emoji}</span>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-white truncate">{note.title}</h4>
                          <p className="text-xs text-gray-400 line-clamp-2 mt-1">{note.preview}</p>
                          <p className="text-xs text-gray-500 mt-1">{note.timestamp}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {!sidebarOpen && (
          <div className="p-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm font-medium mx-auto">
              BJU
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Traffic Light Header */}
        <div className="flex items-center justify-start px-4 py-3 bg-gray-100 border-b">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          {!sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="ml-4 p-1 hover:bg-gray-200 rounded"
            >
              <Bars3Icon className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>

        {/* Note Content */}
        {currentNote ? (
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto p-8">
              {/* Note Title */}
              <h1 className="text-3xl font-bold text-gray-900 mb-6">
                {currentNote.title}
              </h1>

              {/* Hero Image */}
              {currentNote.image && (
                <div className="mb-8">
                  <img 
                    src={currentNote.image}
                    alt={currentNote.title}
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                </div>
              )}

              {/* Content */}
              <div className="prose prose-lg max-w-none">
                {renderContent(currentNote.content)}
              </div>

              {/* Data Table for Polar Bears */}
              {currentNote.id === 'polar-bears' && (
                <div className="mt-8">
                  <table className="w-full border-collapse border border-gray-300 rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Information</th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Detail</th>
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">Reference</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 text-gray-700">Status</td>
                        <td className="border border-gray-300 px-4 py-3 text-gray-700">Vulnerable</td>
                        <td className="border border-gray-300 px-4 py-3">
                          <a href="#" className="text-blue-600 hover:text-blue-800">Polar Bear Facts 🔗</a>
                        </td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 text-gray-700">Population</td>
                        <td className="border border-gray-300 px-4 py-3 text-gray-700">22,000 - 31,000</td>
                        <td className="border border-gray-300 px-4 py-3">
                          <a href="#" className="text-blue-600 hover:text-blue-800">WWF 🔗</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-2">Select a note to view</h2>
              <p>Choose a note from the sidebar to get started</p>
            </div>
          </div>
        )}

        {/* Bottom Toolbar */}
        <div className="border-t bg-white px-8 py-4">
          <div className="flex items-center space-x-4">
            <select className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Paragraph</option>
              <option>Heading 1</option>
              <option>Heading 2</option>
              <option>Heading 3</option>
            </select>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 rounded">
                <BoldIcon className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <ItalicIcon className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <LinkIcon className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded">
                <TableCellsIcon className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesApp;