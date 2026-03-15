import type {
  NavItem,
  TeamMember,
  StudentProfile,
  NewsItem,
  GalleryImage,
  TimelineEvent,
  ServiceItem,
  DonationTier,
  Testimonial,
  ActivityItem,
} from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "nav.home", href: "/" },
  { label: "nav.about", href: "/about" },
  { label: "nav.services", href: "/services" },
  { label: "nav.students", href: "/students" },
  { label: "nav.news", href: "/news" },
  { label: "nav.gallery", href: "/gallery" },
  { label: "nav.contact", href: "/contact" },
  { label: "nav.donate", href: "/donate" },
];

export const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://facebook.com", icon: "Facebook" },
  { name: "Instagram", href: "https://instagram.com", icon: "Instagram" },
  { name: "YouTube", href: "https://youtube.com", icon: "Youtube" },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    nameKey: "about.team1_name",
    roleKey: "about.team1_role",
    bioKey: "about.team1_bio",
    image: "/images/team/person1.jpg",
  },
  {
    nameKey: "about.team2_name",
    roleKey: "about.team2_role",
    bioKey: "about.team2_bio",
    image: "/images/team/person2.jpg",
  },
  {
    nameKey: "about.team3_name",
    roleKey: "about.team3_role",
    bioKey: "about.team3_bio",
    image: "/images/team/person3.jpg",
  },
  {
    nameKey: "about.team4_name",
    roleKey: "about.team4_role",
    bioKey: "about.team4_bio",
    image: "/images/team/person4.jpg",
  },
];

export const STUDENTS: StudentProfile[] = [
  {
    nameKey: "students.s1_name",
    ageKey: "students.s1_age",
    storyKey: "students.s1_story",
    image: "/images/students/student1.jpg",
  },
  {
    nameKey: "students.s2_name",
    ageKey: "students.s2_age",
    storyKey: "students.s2_story",
    image: "/images/students/student2.jpg",
  },
  {
    nameKey: "students.s3_name",
    ageKey: "students.s3_age",
    storyKey: "students.s3_story",
    image: "/images/students/student3.jpg",
  },
  {
    nameKey: "students.s4_name",
    ageKey: "students.s4_age",
    storyKey: "students.s4_story",
    image: "/images/students/student4.jpg",
  },
  {
    nameKey: "students.s5_name",
    ageKey: "students.s5_age",
    storyKey: "students.s5_story",
    image: "/images/students/student5.jpg",
  },
  {
    nameKey: "students.s6_name",
    ageKey: "students.s6_age",
    storyKey: "students.s6_story",
    image: "/images/students/student6.jpg",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    titleKey: "news.n1_title",
    dateKey: "news.n1_date",
    categoryKey: "news.n1_category",
    excerptKey: "news.n1_excerpt",
    image: "/images/news/news1.jpg",
    slug: "annual-thanksgiving-2024",
  },
  {
    titleKey: "news.n2_title",
    dateKey: "news.n2_date",
    categoryKey: "news.n2_category",
    excerptKey: "news.n2_excerpt",
    image: "/images/news/news2.jpg",
    slug: "new-computer-lab",
  },
  {
    titleKey: "news.n3_title",
    dateKey: "news.n3_date",
    categoryKey: "news.n3_category",
    excerptKey: "news.n3_excerpt",
    image: "/images/news/news3.jpg",
    slug: "village-outreach-expands",
  },
  {
    titleKey: "news.n4_title",
    dateKey: "news.n4_date",
    categoryKey: "news.n4_category",
    excerptKey: "news.n4_excerpt",
    image: "/images/news/news4.jpg",
    slug: "students-excel-exams",
  },
  {
    titleKey: "news.n5_title",
    dateKey: "news.n5_date",
    categoryKey: "news.n5_category",
    excerptKey: "news.n5_excerpt",
    image: "/images/news/news5.jpg",
    slug: "summer-bible-camp",
  },
  {
    titleKey: "news.n6_title",
    dateKey: "news.n6_date",
    categoryKey: "news.n6_category",
    excerptKey: "news.n6_excerpt",
    image: "/images/news/news6.jpg",
    slug: "sports-day-champions",
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/images/gallery/1.jpg", alt: "Gallery 1", category: "events", width: 800, height: 600 },
  { src: "/images/gallery/2.jpg", alt: "Gallery 2", category: "daily", width: 600, height: 800 },
  { src: "/images/gallery/3.jpg", alt: "Gallery 3", category: "campus", width: 800, height: 600 },
  { src: "/images/gallery/4.jpg", alt: "Gallery 4", category: "events", width: 600, height: 400 },
  { src: "/images/gallery/5.jpg", alt: "Gallery 5", category: "daily", width: 800, height: 600 },
  { src: "/images/gallery/6.jpg", alt: "Gallery 6", category: "campus", width: 600, height: 800 },
  { src: "/images/gallery/7.jpg", alt: "Gallery 7", category: "events", width: 800, height: 600 },
  { src: "/images/gallery/8.jpg", alt: "Gallery 8", category: "daily", width: 600, height: 600 },
  { src: "/images/gallery/9.jpg", alt: "Gallery 9", category: "campus", width: 800, height: 400 },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { yearKey: "about.t1_year", textKey: "about.t1_text" },
  { yearKey: "about.t2_year", textKey: "about.t2_text" },
  { yearKey: "about.t3_year", textKey: "about.t3_text" },
  { yearKey: "about.t4_year", textKey: "about.t4_text" },
  { yearKey: "about.t5_year", textKey: "about.t5_text" },
  { yearKey: "about.t6_year", textKey: "about.t6_text" },
];

export const SERVICES: ServiceItem[] = [
  { titleKey: "services.s1_title", descKey: "services.s1_desc", icon: "Home" },
  { titleKey: "services.s2_title", descKey: "services.s2_desc", icon: "BookOpen" },
  { titleKey: "services.s3_title", descKey: "services.s3_desc", icon: "Church" },
  { titleKey: "services.s4_title", descKey: "services.s4_desc", icon: "Heart" },
  { titleKey: "services.s5_title", descKey: "services.s5_desc", icon: "Wrench" },
  { titleKey: "services.s6_title", descKey: "services.s6_desc", icon: "Music" },
];

export const DONATION_TIERS: DonationTier[] = [
  {
    titleKey: "donate.tier1_title",
    amountKey: "donate.tier1_amount",
    descKey: "donate.tier1_desc",
  },
  {
    titleKey: "donate.tier2_title",
    amountKey: "donate.tier2_amount",
    descKey: "donate.tier2_desc",
  },
  {
    titleKey: "donate.tier3_title",
    amountKey: "donate.tier3_amount",
    descKey: "donate.tier3_desc",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quoteKey: "testimonials.t1_quote",
    nameKey: "testimonials.t1_name",
    roleKey: "testimonials.t1_role",
    image: "/images/testimonials/t1.jpg",
  },
  {
    quoteKey: "testimonials.t2_quote",
    nameKey: "testimonials.t2_name",
    roleKey: "testimonials.t2_role",
    image: "/images/testimonials/t2.jpg",
  },
  {
    quoteKey: "testimonials.t3_quote",
    nameKey: "testimonials.t3_name",
    roleKey: "testimonials.t3_role",
    image: "/images/testimonials/t3.jpg",
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    titleKey: "activities.item1_title",
    descKey: "activities.item1_desc",
    image: "/images/activities/1.jpg",
  },
  {
    titleKey: "activities.item2_title",
    descKey: "activities.item2_desc",
    image: "/images/activities/2.jpg",
  },
  {
    titleKey: "activities.item3_title",
    descKey: "activities.item3_desc",
    image: "/images/activities/3.jpg",
  },
  {
    titleKey: "activities.item4_title",
    descKey: "activities.item4_desc",
    image: "/images/activities/4.jpg",
  },
  {
    titleKey: "activities.item5_title",
    descKey: "activities.item5_desc",
    image: "/images/activities/5.jpg",
  },
  {
    titleKey: "activities.item6_title",
    descKey: "activities.item6_desc",
    image: "/images/activities/6.jpg",
  },
];

export const STATS = [
  { value: "50+", labelKey: "stats.children" },
  { value: "19", labelKey: "stats.years" },
  { value: "12", labelKey: "stats.villages" },
  { value: "22", labelKey: "stats.graduates" },
];
