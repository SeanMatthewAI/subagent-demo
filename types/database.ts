export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string | null
          name: string | null
          avatar_url: string | null
          initials: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email?: string | null
          name?: string | null
          avatar_url?: string | null
          initials?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          name?: string | null
          avatar_url?: string | null
          initials?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      folders: {
        Row: {
          id: string
          user_id: string
          name: string
          icon: string | null
          parent_id: string | null
          is_system: boolean
          type: 'folder' | 'tag'
          count: number
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          icon?: string | null
          parent_id?: string | null
          is_system?: boolean
          type?: 'folder' | 'tag'
          count?: number
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          icon?: string | null
          parent_id?: string | null
          is_system?: boolean
          type?: 'folder' | 'tag'
          count?: number
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      notes: {
        Row: {
          id: string
          user_id: string
          title: string
          content: string | null
          preview: string | null
          thumbnail_url: string | null
          hero_image_url: string | null
          folder_id: string | null
          is_locked: boolean
          is_archived: boolean
          is_deleted: boolean
          deleted_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          content?: string | null
          preview?: string | null
          thumbnail_url?: string | null
          hero_image_url?: string | null
          folder_id?: string | null
          is_locked?: boolean
          is_archived?: boolean
          is_deleted?: boolean
          deleted_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          content?: string | null
          preview?: string | null
          thumbnail_url?: string | null
          hero_image_url?: string | null
          folder_id?: string | null
          is_locked?: boolean
          is_archived?: boolean
          is_deleted?: boolean
          deleted_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      note_tags: {
        Row: {
          id: string
          note_id: string
          tag_id: string
          created_at: string
        }
        Insert: {
          id?: string
          note_id: string
          tag_id: string
          created_at?: string
        }
        Update: {
          id?: string
          note_id?: string
          tag_id?: string
          created_at?: string
        }
      }
      note_attachments: {
        Row: {
          id: string
          note_id: string
          file_url: string
          file_name: string
          file_type: string
          file_size: number
          created_at: string
        }
        Insert: {
          id?: string
          note_id: string
          file_url: string
          file_name: string
          file_type: string
          file_size: number
          created_at?: string
        }
        Update: {
          id?: string
          note_id?: string
          file_url?: string
          file_name?: string
          file_type?: string
          file_size?: number
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      search_notes: {
        Args: {
          search_query: string
          user_id_param: string
        }
        Returns: {
          id: string
          title: string
          content: string
          preview: string
          created_at: string
          rank: number
        }[]
      }
      get_recent_notes: {
        Args: {
          user_id_param: string
          limit_param?: number
          offset_param?: number
        }
        Returns: {
          id: string
          title: string
          preview: string
          thumbnail_url: string
          created_at: string
        }[]
      }
      get_notes_by_folder: {
        Args: {
          folder_id_param: string
          user_id_param: string
          limit_param?: number
          offset_param?: number
        }
        Returns: {
          id: string
          title: string
          preview: string
          thumbnail_url: string
          created_at: string
        }[]
      }
      get_folder_tree: {
        Args: {
          user_id_param: string
        }
        Returns: Json
      }
      restore_note: {
        Args: {
          note_id_param: string
          user_id_param: string
        }
        Returns: boolean
      }
      permanently_delete_note: {
        Args: {
          note_id_param: string
          user_id_param: string
        }
        Returns: boolean
      }
      cleanup_deleted_notes: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      create_default_folders: {
        Args: {
          user_id_param: string
        }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}