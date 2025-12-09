export type Restaurant = {
  id: string;
  name: string;
  rating?: number;
  filterIds?: string[];
  image_url?: string;
  delivery_time_minutes?: number;
};

export type Filter = {
  id: string;
  name: string;
  image_url?: string;
};
