export interface Artwork {
  id: number;
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

export interface PaginationInfo {
  total: number;
  limit: number;
  offset: number;
  total_pages: number;
  current_page: number;
  next_url: string | null;
  prev_url: string | null;
}

export interface Config {
  iiif_url: string;
  website_url: string;
}

export interface APIResponse {
  pagination: PaginationInfo;
  data: Artwork[];
  info: {
    license_text: string;
    license_links: string[];
    version: string;
  };
  config: Config;
}

export interface SelectionState {
  selectedRows: Set<number>;
  deselectedRows: Set<number>;
}