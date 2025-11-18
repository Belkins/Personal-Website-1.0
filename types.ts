export interface Venture {
  id: number;
  name: string;
  role: string;
  description: string;
  year: string;
  image: string;
  link: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}
