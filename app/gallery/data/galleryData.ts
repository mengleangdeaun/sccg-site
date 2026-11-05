export type MediaType = "image" | "video";

export interface GalleryItem {
  id: string;
  type: MediaType;
  src: string;
  thumbnail: string;
  title: string;
  description: string;
  // Bento grid sizing: "sm" = 1x1, "md" = 2x1, "lg" = 2x2, "tall" = 1x2
  size: "sm" | "md" | "lg" | "tall";
}

export interface Category {
  id: string;
  label: string;
  icon: string;
  color: string;
  items: GalleryItem[];
}

export const categories: Category[] = [
  {
    id: "training",
    label: "Training",
    icon: "📚",
    color: "from-blue-500 to-indigo-600",
    items: [
      {
        id: "t1",
        type: "video",
        src: "/gallery/training/vdo_1.mp4",
        thumbnail: "/gallery/training/thumnail.jpg",
        title: "",
        description: "",
        size: "lg",
      },
      {
        id: "t2",
        type: "image",
        src: "/gallery/training/photo_2026-05-06_17-45-06 (2).jpg",
        thumbnail: "/gallery/training/photo_2026-05-06_17-45-06 (2).jpg",
        title: "Staff Capacity Building",
        description: "",
        size: "md",
      },
      {
        id: "t3",
        type: "image",
        src: "/gallery/training/photo_2026-07-01_12-27-38.jpg",
        thumbnail: "/gallery/training/photo_2026-07-01_12-27-38.jpg",
        title: "",
        description: "",
        size: "tall",
      },
      {
        id: "t4",
        type: "image",
        src: "/gallery/training/photo_2026-07-01_13-54-08.jpg",
        thumbnail: "/gallery/training/photo_2026-07-01_13-54-08.jpg",
        title: "",
        description: "",
        size: "sm",
      },
      {
        id: "t5",
        type: "image",
        src: "/gallery/training/photo_2026-05-06_17-45-06.jpg",
        thumbnail: "/gallery/training/photo_2026-05-06_17-45-06.jpg",
        title: "Staff Capacity Building",
        description: "",
        size: "md",
      },
      {
        id: "t6",
        type: "image",
        src: "/gallery/training/photo_2026-06-04_17-36-51.jpg",
        thumbnail: "/gallery/training/photo_2026-06-04_17-36-51.jpg",
        title: "Staff Capacity Building",
        description: "",
        size: "sm",
      },

    ],
  },
  {
    id: "team-building",
    label: "Team Activity",
    icon: "🤝",
    color: "from-emerald-500 to-teal-600",
    items: [
      {
        id: "tb1",
        type: "image",
        src: "/gallery/tbd/photo_2023-12-25_13-18-42.jpg",
        thumbnail: "/gallery/tbd/photo_2023-12-25_13-18-42.jpg",
        title: "Company Trip",
        description: "",
        size: "md",
      },
      {
        id: "tb2",
        type: "image",
        src: "/gallery/tbd/photo_2022-12-18_17-14-01.jpg",
        thumbnail: "/gallery/tbd/photo_2022-12-18_17-14-01.jpg",
        title: "Company Trip",
        description: "",
        size: "lg",
      },
      {
        id: "tb3",
        type: "video",
        src: "/gallery/tbd/valentine.mp4",
        thumbnail: "/gallery/tbd/valentine.jpg",
        title: "",
        description: "",
        size: "sm",
      },
      {
        id: "tb4",
        type: "image",
        src: "/gallery/tbd/photo_2024-04-11_17-27-02.jpg",
        thumbnail: "/gallery/tbd/photo_2024-04-11_17-27-02.jpg",
        title: "",
        description: "",
        size: "sm",
      },
      {
        id: "tb5",
        type: "image",
        src: "/gallery/tbd/photo_2021-10-23_14-14-03.jpg",
        thumbnail: "/gallery/tbd/photo_2021-10-23_14-14-03.jpg",
        title: "",
        description: "",
        size: "lg",
      },
      {
        id: "tb7",
        type: "image",
        src: "/gallery/tbd/photo_2023-12-24_11-41-36.jpg",
        thumbnail: "/gallery/tbd/photo_2023-12-24_11-41-36.jpg",
        title: "",
        description: "",
        size: "sm",
      },
    ],
  },
  {
    id: "csr",
    label: "CSR",
    icon: "💚",
    color: "from-amber-500 to-orange-600",
    items: [
      {
        id: "c1",
        type: "image",
        src: "/gallery/csr/photo_2026-07-01_11-23-44.jpg",
        thumbnail: "/gallery/csr/photo_2026-07-01_11-23-44.jpg",
        title: "SCCGroup Charity",
        description: "",
        size: "lg",
      },
      {
        id: "c2",
        type: "image",
        src: "/gallery/csr/photo_2026-07-01_11-37-25.jpg",
        thumbnail: "/gallery/csr/photo_2026-07-01_11-37-25.jpg",
        title: "",
        description: "",
        size: "md",
      },
      {
        id: "c3",
        type: "video",
        src: "/gallery/csr/csr.mp4",
        thumbnail: "/gallery/csr/photo_2025-12-22_15-34-26.jpg",
        title: "Packing Donations",
        description: "Volunteers organizing donation boxes with clothes and food items.",
        size: "tall",
      },
      {
        id: "c4",
        type: "image",
        src: "/gallery/csr/photo_2025-10-18_13-58-22.jpg",
        thumbnail: "/gallery/csr/photo_2025-10-18_13-58-22.jpg",
        title: "",
        description: "",
        size: "sm",
      },
      {
        id: "c5",
        type: "image",
        src: "/gallery/csr/photo_2026-07-01_11-35-17.jpg",
        thumbnail: "/gallery/csr/photo_2026-07-01_11-35-17.jpg",
        title: "",
        description: "",
        size: "sm",
      },
      {
        id: "c6",
        type: "image",
        src: "/gallery/csr/photo_2025-12-22_15-34-26.jpg",
        thumbnail: "/gallery/csr/photo_2025-12-22_15-34-26.jpg",
        title: "",
        description: "",
        size: "sm",
      },
      {
        id: "c7",
        type: "image",
        src: "/gallery/csr/photo_2026-07-01_11-24-04.jpg",
        thumbnail: "/gallery/csr/photo_2026-07-01_11-24-04.jpg",
        title: "",
        description: "",
        size: "sm",
      },
      {
        id: "c8",
        type: "image",
        src: "/gallery/csr/2.webp",
        thumbnail: "/gallery/csr/2.webp",
        title: "",
        description: "",
        size: "md",
      },
        {
        id: "c9",
        type: "image",
        src: "/gallery/csr/photo_2026-07-01_11-23-21.jpg",
        thumbnail: "/gallery/csr/photo_2026-07-01_11-23-21.jpg",
        title: "",
        description: "",
        size: "sm",
      },
        {
        id: "c10",
        type: "image",
        src: "/gallery/csr/1.webp",
        thumbnail: "/gallery/csr/1.webp",
        title: "",
        description: "",
        size: "sm",
      },
    ],
  },

];
