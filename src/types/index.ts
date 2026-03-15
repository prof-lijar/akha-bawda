export interface NavItem {
  label: string;
  href: string;
}

export interface TeamMember {
  nameKey: string;
  roleKey: string;
  bioKey: string;
  image: string;
}

export interface StudentProfile {
  nameKey: string;
  ageKey: string;
  storyKey: string;
  image: string;
}

export interface NewsItem {
  titleKey: string;
  dateKey: string;
  categoryKey: string;
  excerptKey: string;
  image: string;
  slug: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: "events" | "daily" | "campus";
  width: number;
  height: number;
}

export interface TimelineEvent {
  yearKey: string;
  textKey: string;
}

export interface ServiceItem {
  titleKey: string;
  descKey: string;
  icon: string;
}

export interface DonationTier {
  titleKey: string;
  amountKey: string;
  descKey: string;
}

export interface Testimonial {
  quoteKey: string;
  nameKey: string;
  roleKey: string;
  image: string;
}

export interface ActivityItem {
  titleKey: string;
  descKey: string;
  image: string;
}
