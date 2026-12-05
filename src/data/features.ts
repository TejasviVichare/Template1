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
        src: "/images/Image2.jpg",
        alt: "Elegant residential interior",
      },
      {
        src: "/images/set1.png",
        alt: "Warm living room interior",
      },
      {
        src: "/images/set2.png",
        alt: "Contemporary residential space",
      },
      {
        src: "/images/set3.png",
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
        src: "/images/Image3.jpg",
        alt: "Modern commercial interior",
      },
      {
        src: "/images/set4.png",
        alt: "Contemporary office space",
      },
      {
        src: "/images/set5.png",
        alt: "Designed commercial lounge",
      },
      {
        src: "/images/set6.png",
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
        src: "/images/Image4.jpg",
        alt: "Interior design detail",
      },
      {
        src: "/images/set7.png",
        alt: "Natural materials and textures",
      },
      {
        src: "/images/set8.png",
        alt: "Furniture and lighting detail",
      },
      {
        src: "/images/set9.png",
        alt: "Refined interior styling",
      },
    ],
  },
];