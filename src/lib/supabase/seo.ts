import { api } from '@/lib/api';
import { SEOMetadata, SEOMetadataInput } from '@/types/seo';

// Replaced direct Supabase calls with backend API calls

export async function getSEOMetadataByPath(path: string): Promise<SEOMetadata | null> {
  try {
    const { data } = await api.get('/seo', { params: { path } });
    return data;
  } catch (error) {
    console.error('Error fetching SEO metadata:', error);
    return null;
  }
}

export async function upsertSEOMetadata(metadata: SEOMetadataInput): Promise<string | null> {
  try {
    const { data } = await api.post('/seo', metadata);
    return data;
  } catch (error) {
    console.error('Error upserting SEO metadata:', error);
    return null;
  }
}

export async function deleteSEOMetadata(path: string): Promise<boolean> {
  try {
    await api.delete('/seo', { params: { path } });
    return true;
  } catch (error) {
    console.error('Error deleting SEO metadata:', error);
    return false;
  }
} 