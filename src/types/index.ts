export interface NavSubItem {
  label: string;
  href: string;
}

export interface MegaMenuColumn {
  title: string;
  items: NavSubItem[];
}

export interface NavItem {
  label: string;
  href: string;
  megaMenu?: MegaMenuColumn[];
  submenu?: NavSubItem[];
}

export interface HeroAvatar {
  src: string;
  alt: string;
}

export interface HeroTile {
  src: string;
  alt: string;
  href: string;
  variantClass: string;
}

export interface ProjectTag {
  label: string;
  isFilled?: boolean;
}

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  description: string;
  image: string;
  href: string;
  githubUrl?: string;
  metricBadge?: string;
  tags: ProjectTag[];
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  description: string;
  href: string;
  tags: string[];
  isFilledIcon?: boolean;
}

export interface ProcessItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  image: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  isPopular?: boolean;
  features: string[];
}

export interface BrandLogo {
  id: string;
  src: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  isDark?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  tags: string[];
  isPublished: boolean;
  publishedAt: string;
}
