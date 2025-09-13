import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { User, Collection, Item, SearchFilters } from './types';
import { supabase } from './supabaseClient';

// These hooks implement Supabase queries and mutations with best practices

export const useUser = (userId?: string) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: async (): Promise<User | null> => {
      if (!userId) return null;
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });
};

export const useCollections = (userId?: string) => {
  return useQuery({
    queryKey: ['collections', userId],
    queryFn: async (): Promise<Collection[]> => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from('collections')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    },
    enabled: !!userId,
  });
};

export const useCollection = (collectionId?: string) => {
  return useQuery({
    queryKey: ['collection', collectionId],
    queryFn: async (): Promise<Collection | null> => {
      if (!collectionId) return null;
      const { data, error } = await supabase
        .from('collections')
        .select('*')
        .eq('id', collectionId)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!collectionId,
  });
};

export const useItems = (collectionId?: string, filters?: SearchFilters) => {
  return useQuery({
    queryKey: ['items', collectionId, filters],
    queryFn: async (): Promise<Item[]> => {
      if (!collectionId) return [];
      let query = supabase.from('items').select('*').eq('collection_id', collectionId);

      if (filters?.query) {
        query = query.ilike('title', `%${filters.query}%`);
      }
      if (filters?.tags && filters.tags.length > 0) {
        query = query.contains('tags', filters.tags);
      }
      if (filters?.date_from) {
        query = query.gte('created_at', filters.date_from);
      }
      if (filters?.date_to) {
        query = query.lte('created_at', filters.date_to);
      }

      const { data, error } = await query.order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    },
    enabled: !!collectionId,
  });
};

export const useCreateCollection = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<Collection, 'id' | 'created_at' | 'updated_at'>): Promise<Collection> => {
      const { data: created, error } = await supabase
        .from('collections')
        .insert(data)
        .select()
        .single();
      if (error) throw error;
      return created;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
};

export const useUpdateCollection = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<Collection> & { id: string }): Promise<Collection> => {
      const { data: updated, error } = await supabase
        .from('collections')
        .update(data)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return updated;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
      queryClient.invalidateQueries({ queryKey: ['collection'] });
    },
  });
};

export const useDeleteCollection = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const { error } = await supabase.from('collections').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections'] });
    },
  });
};

export const useCreateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Omit<Item, 'id' | 'created_at' | 'updated_at'>): Promise<Item> => {
      const { data: created, error } = await supabase
        .from('items')
        .insert(data)
        .select()
        .single();
      if (error) throw error;
      return created;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
};

export const useUpdateItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<Item> & { id: string }): Promise<Item> => {
      const { data: updated, error } = await supabase
        .from('items')
        .update(data)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return updated;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
};

export const useDeleteItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const { error } = await supabase.from('items').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });
};


