import type { APIResponse } from '../types/artwork';

const BASE_URL = 'https://api.artic.edu/api/v1/artworks';

export const fetchArtworks = async (page: number): Promise<APIResponse> => {
  try {
    const response = await fetch(`${BASE_URL}?page=${page}&fields=id,title,place_of_origin,artist_display,inscriptions,date_start,date_end`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching artworks:', error);
    throw error;
  }
};