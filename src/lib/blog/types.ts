export type BlogBlock = {
  h2: string;
  paragraphs: string[];
  list?: string[];
  note?: string;
};

export type BlogFaq = { q: string; a: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  author: string;
  keywords: string[];
  cover: { src: string; alt: string };
  cluster: string;
  readMinutes: number;
  lede: string;
  sections: BlogBlock[];
  faq: BlogFaq[];
  related: string[];
};
