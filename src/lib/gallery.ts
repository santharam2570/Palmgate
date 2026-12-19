// Gallery entries for /gallery.
// Drop matching files into public/gallery/ (e.g. training-01.jpg) to replace placeholders.

export const galleryCategories = [
  { id: "all", label: "All" },
  { id: "training", label: "Training" },
  { id: "events", label: "Events" },
  { id: "office", label: "Office" },
  { id: "team", label: "Team" },
] as const;

export type GalleryCategoryId = (typeof galleryCategories)[number]["id"];

export type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<GalleryCategoryId, "all">;
  caption: string;
  /** Path under /public, e.g. /gallery/training-01.jpg */
  src?: string;
  /** Masonry span hint */
  span?: "normal" | "wide" | "tall";
};

export const galleryItems: GalleryItem[] = [
  {
    id: "training-01",
    title: "SAP classroom session",
    category: "training",
    caption: "Live instructor-led training in the UAE",
    src: "/gallery/training-01.jpg",
    span: "wide",
  },
  {
    id: "training-02",
    title: "Hands-on lab",
    category: "training",
    caption: "Practice systems and real project scenarios",
    src: "/gallery/training-02.jpg",
  },
  {
    id: "events-01",
    title: "Batch inauguration",
    category: "events",
    caption: "Welcoming a new cohort",
    src: "/gallery/events-01.jpg",
    span: "tall",
  },
  {
    id: "office-01",
    title: "Head office",
    category: "office",
    caption: "Palmgate International FZC LLC",
    src: "/gallery/office-01.jpg",
  },
  {
    id: "team-01",
    title: "Counselling desk",
    category: "team",
    caption: "One-to-one guidance for learners",
    src: "/gallery/team-01.jpg",
  },
  {
    id: "training-03",
    title: "Demo class",
    category: "training",
    caption: "Sit in before you commit",
    src: "/gallery/training-03.jpg",
  },
  {
    id: "events-02",
    title: "Certificate day",
    category: "events",
    caption: "Celebrating course completion",
    src: "/gallery/events-02.jpg",
    span: "wide",
  },
  {
    id: "office-02",
    title: "Meeting space",
    category: "office",
    caption: "Client and partner discussions",
    src: "/gallery/office-02.jpg",
  },
  {
    id: "team-02",
    title: "Training facilitators",
    category: "team",
    caption: "Practitioners who teach from experience",
    src: "/gallery/team-02.jpg",
    span: "tall",
  },
  {
    id: "training-04",
    title: "Online live session",
    category: "training",
    caption: "Classroom and remote learners together",
    src: "/gallery/training-04.jpg",
  },
  {
    id: "events-03",
    title: "Industry talk",
    category: "events",
    caption: "Guest insights from the field",
    src: "/gallery/events-03.jpg",
  },
  {
    id: "team-03",
    title: "Support team",
    category: "team",
    caption: "Admissions, scheduling and placement support",
    src: "/gallery/team-03.jpg",
  },
];
