// Generated Supabase types
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      folders: {
        Row: {
          count: number | null
          created_at: string
          icon: string | null
          id: string
          is_system: boolean | null
          name: string
          parent_id: string | null
          sort_order: number | null
          type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          count?: number | null
          created_at?: string
          icon?: string | null
          id?: string
          is_system?: boolean | null
          name: string
          parent_id?: string | null
          sort_order?: number | null
          type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          count?: number | null
          created_at?: string
          icon?: string | null
          id?: string
          is_system?: boolean | null
          name?: string
          parent_id?: string | null
          sort_order?: number | null
          type?: string
          updated_at?: string
          user_id?: string
        }
      }
      note_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          note_id: string
        }
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          note_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          note_id?: string
        }
      }
      note_tags: {
        Row: {
          created_at: string
          id: string
          note_id: string
          tag_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          note_id: string
          tag_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note_id?: string
          tag_id?: string
        }
      }
      notes: {
        Row: {
          content: string | null
          created_at: string
          deleted_at: string | null
          folder_id: string | null
          hero_image_url: string | null
          id: string
          is_archived: boolean | null
          is_deleted: boolean | null
          is_locked: boolean | null
          preview: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          content?: string | null
          created_at?: string
          deleted_at?: string | null
          folder_id?: string | null
          hero_image_url?: string | null
          id?: string
          is_archived?: boolean | null
          is_deleted?: boolean | null
          is_locked?: boolean | null
          preview?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          deleted_at?: string | null
          folder_id?: string | null
          hero_image_url?: string | null
          id?: string
          is_archived?: boolean | null
          is_deleted?: boolean | null
          is_locked?: boolean | null
          preview?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          id: string
          initials: string | null
          name: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          id: string
          initials?: string | null
          name?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          id?: string
          initials?: string | null
          name?: string | null
          updated_at?: string
        }
      }
    }
    Functions: {
      cleanup_deleted_notes: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      create_default_folders: {
        Args: { user_uuid: string }
        Returns: undefined
      }
      get_folder_tree: {
        Args: { user_uuid?: string }
        Returns: {
          id: string
          name: string
          icon: string
          parent_id: string
          type: string
          is_system: boolean
          count: number
          sort_order: number
          level: number
        }[]
      }
      get_notes_by_folder: {
        Args: {
          folder_uuid: string
          user_uuid?: string
          page_offset?: number
          limit_count?: number
        }
        Returns: {
          id: string
          title: string
          preview: string
          thumbnail_url: string
          is_locked: boolean
          created_at: string
          updated_at: string
          total_count: number
        }[]
      }
      get_recent_notes: {
        Args: { user_uuid?: string; limit_count?: number }
        Returns: {
          id: string
          title: string
          preview: string
          folder_id: string
          folder_name: string
          updated_at: string
        }[]
      }
      permanently_delete_note: {
        Args: { note_id: string }
        Returns: undefined
      }
      restore_note: {
        Args: { note_id: string }
        Returns: undefined
      }
      search_notes: {
        Args: {
          search_query: string
          user_uuid?: string
          folder_filter?: string
          include_archived?: boolean
          limit_count?: number
        }
        Returns: {
          id: string
          title: string
          content: string
          preview: string
          folder_id: string
          folder_name: string
          created_at: string
          updated_at: string
          rank: number
        }[]
      }
    }
  }
}

// Helper types for easier usage
export type Note = Database['public']['Tables']['notes']['Row']
export type NoteInsert = Database['public']['Tables']['notes']['Insert']
export type NoteUpdate = Database['public']['Tables']['notes']['Update']

export type Folder = Database['public']['Tables']['folders']['Row']
export type FolderInsert = Database['public']['Tables']['folders']['Insert']
export type FolderUpdate = Database['public']['Tables']['folders']['Update']

export type Profile = Database['public']['Tables']['profiles']['Row']
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

export type NoteAttachment = Database['public']['Tables']['note_attachments']['Row']
export type NoteAttachmentInsert = Database['public']['Tables']['note_attachments']['Insert']
export type NoteAttachmentUpdate = Database['public']['Tables']['note_attachments']['Update']

export type NoteTag = Database['public']['Tables']['note_tags']['Row']
export type NoteTagInsert = Database['public']['Tables']['note_tags']['Insert']
export type NoteTagUpdate = Database['public']['Tables']['note_tags']['Update']

// Extended types for frontend usage
export interface FolderWithChildren extends Folder {
  children?: FolderWithChildren[]
}

export interface NoteWithDetails extends Note {
  folder_name?: string
  tags?: Folder[]
  attachments?: NoteAttachment[]
}

export interface NotesState {
  notes: NoteWithDetails[]
  folders: FolderWithChildren[]
  selectedNoteId: string | null
  selectedFolderId: string | null
  searchQuery: string
  expandedFolders: string[]
}

// Search and function return types
export type SearchResult = Database['public']['Functions']['search_notes']['Returns'][0]
export type RecentNote = Database['public']['Functions']['get_recent_notes']['Returns'][0]
export type FolderTreeItem = Database['public']['Functions']['get_folder_tree']['Returns'][0]
export type NotesInFolder = Database['public']['Functions']['get_notes_by_folder']['Returns'][0]