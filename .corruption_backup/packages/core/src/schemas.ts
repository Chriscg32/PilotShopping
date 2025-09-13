import { z } from 'zod';

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().optional(),
  avatar_url: z.string().url().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const collectionSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  color: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const itemSchema = z.object({
  id: z.string(),
  collection_id: z.string(),
  user_id: z.string(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  url: z.string().url().optional(),
  tags: z.array(z.string()),
  created_at: z.string(),
  updated_at: z.string(),
});

export const tagSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Name is required'),
  color: z.string().optional(),
  created_at: z.string(),
});

export const searchFiltersSchema = z.object({
  query: z.string().optional(),
  tags: z.array(z.string()).optional(),
  collection_id: z.string().optional(),
  date_from: z.string().optional(),
  date_to: z.string().optional(),
});

export const createCollectionSchema = collectionSchema.omit({
  id: true,
  user_id: true,
  created_at: true,
  updated_at: true,
});

export const updateCollectionSchema = createCollectionSchema.partial();

export const createItemSchema = itemSchema.omit({
  id: true,
  user_id: true,
  created_at: true,
  updated_at: true,
});

export const updateItemSchema = createItemSchema.partial();


