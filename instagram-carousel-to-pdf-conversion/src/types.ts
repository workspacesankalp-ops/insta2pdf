export interface CarouselImage {
  id: string;
  url: string;
  name: string;
  blob?: Blob;
}

export type AppStep = 'input' | 'loading' | 'preview' | 'error';

export interface FetchResult {
  success: boolean;
  images: CarouselImage[];
  error?: string;
  postInfo?: {
    username?: string;
    caption?: string;
  };
}
