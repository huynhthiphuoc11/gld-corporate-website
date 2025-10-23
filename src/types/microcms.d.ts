export interface MicroCMSContent {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  revisedAt: string;
}

export interface Work extends MicroCMSContent {
  title: string;
  description: string;
  thumbnail: {
    url: string;
    width: number;
    height: number;
  };
  images: Array<{
    url: string;
    width: number;
    height: number;
  }>;
  category: string;
  tags: string[];
}

export interface News extends MicroCMSContent {
  title: string;
  content: string;
  thumbnail?: {
    url: string;
    width: number;
    height: number;
  };
  category: string;
}

