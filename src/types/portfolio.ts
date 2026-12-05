export type PhotoOrientation = 'landscape' | 'portrait';

export interface InteriorPhoto {
  id: string;
  url: string;
  alt: string;
  category: string;
  orientation: PhotoOrientation;
}

export interface GalleryItem extends InteriorPhoto {
  projectName: string;
  locationLabel: string;
  spanClass: 'hero-wide' | 'tall-portrait' | 'medium-card' | 'small-accent';
  parallaxSpeed: number;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullNarrative: string;
  area: string;
  scope: string;
  materials: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface DifferentiatorItem {
  index: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context: string;
}
