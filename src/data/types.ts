export interface TimelineEntry {
  org: string;
  role: string;
  dates: string;
  location?: string;
  details?: string[];
}

export interface CarouselImage {
  src: string;
  /** Short tagline shown under the photo, e.g. "Define Tables — after loading Courses.edg". */
  caption?: string;
}

export interface Project {
  title: string;
  stack: string[];
  description: string;
  /** Longer paragraphs for the detail view; the post-it face shows `description`. */
  details?: string[];
  image: string;
  imageAlt?: string;
  /** 3-4 photos for the detail-view carousel; falls back to `image` when absent. */
  images?: CarouselImage[];
  link?: string;
}

export interface UserData {
  id: 'fred' | 'caully';
  name: string;
  title: string;
  intro: string;
  links: {
    github: string;
    linkedin?: string;
    email?: string;
  };
  education: TimelineEntry[];
  experience: TimelineEntry[];
  projects: Project[];
  showArt?: boolean;
}
