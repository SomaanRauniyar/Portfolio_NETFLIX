export interface Project {
  id: string;
  title: string;
  description: string;
  imageId: string;
  githubUrl: string;
  liveUrl?: string;
  tags: string[];
}

export interface Experience {
  id: string;
  year: number;
  title: string;
  duration: string;
  description: string;
  details: string;
  imageId: string;
  links?: { label: string; url: string }[];
  media?: { type: 'image'; id: string }[];
  tags?: string[];
}
