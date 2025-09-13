export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Collection {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  color?: string;
  created_at: string;
  updated_at: string;
}

export interface Item {
  id: string;
  collection_id: string;
  user_id: string;
  title: string;
  description?: string;
  url?: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface Tag {
  id: string;
  name: string;
  color?: string;
  created_at: string;
}

export interface SearchFilters {
  query?: string;
  tags?: string[];
  collection_id?: string;
  date_from?: string;
  date_to?: string;
}


