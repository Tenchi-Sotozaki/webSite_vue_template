import { useSupabaseClient, useSupabaseUser } from '#imports';
import type { PortfolioImage } from '~/types';

export const useSupabase = () => {
  const client = useSupabaseClient();
  const user = useSupabaseUser();

  const fetchImages = async (): Promise<PortfolioImage[]> => {
    const { data, error } = await client
      .from('portfolio_images')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data as PortfolioImage[];
  };

  const uploadImage = async (file: File): Promise<string> => {
    const path = `${Date.now()}_${file.name}`;
    const { error } = await client.storage.from('images').upload(path, file);
    if (error) throw error;
    const { data } = client.storage.from('images').getPublicUrl(path);
    return data.publicUrl;
  };

  const saveImage = async (payload: Omit<PortfolioImage, 'id' | 'created_at'>) => {
    const { error } = await client.from('portfolio_images').insert(payload);
    if (error) throw error;
  };

  const deleteImage = async (id: string) => {
    const { error } = await client.from('portfolio_images').delete().eq('id', id);
    if (error) throw error;
  };

  return { user, fetchImages, uploadImage, saveImage, deleteImage };
};
