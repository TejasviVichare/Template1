import type { FeatureImage } from "@/components/sections/FeatureSection";

type Feature = {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  images: FeatureImage[];
  imagePosition: "left" | "right";
  background: string;
  textColor: string;
  accentColor?: string;
};

export const features: Feature[] = [
  {
    title: "Thoughtful design,\nbeautiful living.",
    subtitle: "RESIDENTIAL INTERIORS",
    buttonText: "Discover more",
    buttonHref: "/projects/residential",
    imagePosition: "left",
    background: "#e9e5df",
    textColor: "#24231f",
    accentColor: "#777064",
    images: [
      {
        src: "/images/Image1.jpg",
        alt: "Elegant residential interior",
      },
      {
        src: "/images/Image2.jpg",
        alt: "Warm living room interior",
      },
      {
        src: "/images/Image3.jpg",
        alt: "Contemporary residential space",
      },
      {
        src: "/images/Image4.jpg",
        alt: "Minimal bedroom interior",
      },
    ],
  },

  {
    title: "Spaces that inspire\nnew possibilities.",
    subtitle: "COMMERCIAL INTERIORS",
    buttonText: "Explore spaces",
    buttonHref: "/projects/commercial",
    imagePosition: "right",
    background: "#d9d5ce",
    textColor: "#24231f",
    accentColor: "#777064",
    images: [
      {
        src: "/images/Image1.jpg",
        alt: "Modern commercial interior",
      },
      {
        src: "/images/Image2.jpg",
        alt: "Contemporary office space",
      },
      {
        src: "/images/Image3.jpg",
        alt: "Designed commercial lounge",
      },
      {
        src: "/images/Image4.jpg",
        alt: "Minimal workspace interior",
      },
    ],
  },

  {
    title: "Every detail,\nconsidered.",
    subtitle: "DESIGN & DETAIL",
    buttonText: "View our approach",
    buttonHref: "/services",
    imagePosition: "left",
    background: "#efede8",
    textColor: "#24231f",
    accentColor: "#777064",
    images: [
      {
        src: "/images/Image1.jpg",
        alt: "Interior design detail",
      },
      {
        src: "/images/Image2.jpg",
        alt: "Natural materials and textures",
      },
      {
        src: "/images/Image3.jpg",
        alt: "Furniture and lighting detail",
      },
      {
        src: "/images/Image4.jpg",
        alt: "Refined interior styling",
      },
    ],
  },
];