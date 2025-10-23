export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
}

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export {};

