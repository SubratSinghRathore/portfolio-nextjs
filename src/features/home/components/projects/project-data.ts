import { SiNextdotjs, SiTypescript, SiNodedotjs, SiMongodb, SiTensorflow, SiOpencv, SiTailwindcss, SiRedis, SiGraphql, SiAlmalinux as SiAmazon, SiYolo, SiPython, SiLivekit, SiN8N } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { TbBrandFramerMotion } from "react-icons/tb";

export interface Tech {
  name: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: Tech[];
  image: string;
  accent: string;
  accentSoft: string;
  year: string;
  category: string;
  link?: string;
  video?: string;
}

export const ACCENTS = {
  coral: { main: "#E8553A", soft: "rgba(232, 85, 58, 0.12)", glow: "rgba(232, 85, 58, 0.25)" },
  emerald: { main: "#34D399", soft: "rgba(52, 211, 153, 0.12)", glow: "rgba(52, 211, 153, 0.25)" },
  sapphire: { main: "#60A5FA", soft: "rgba(96, 165, 250, 0.12)", glow: "rgba(96, 165, 250, 0.25)" },
};

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Learning Platform",
    subtitle: "Digital Learning & Online Education Platform",
    description:
      "A modern e-learning platform designed to enhance digital education through interactive learning experiences, online courses, educational resources, and a seamless student-friendly interface.",
    tags: [
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "LiveKit", icon: SiLivekit, color: "#FF4F64" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Motion", icon: TbBrandFramerMotion, color: "#FF00AA" },
    ],
    image: "/ai-project.png",
    accent: ACCENTS.coral.main,
    accentSoft: ACCENTS.coral.soft,
    year: "2026",
    category: "EdTech",
    link: "#",
    video: "https://res.cloudinary.com/v6epphgv/video/upload/v1796383764/Video_Project_1.mp4",
  },
  {
    id: 2,
    title: "Sunbird Education Centre",
    subtitle: "Educational Institution & Digital Presence",
    description:
      "A modern and responsive educational website designed to establish a strong digital presence, showcase academic programs, provide institutional information, and simplify communication between students and the institution.",
    tags: [
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Motion", icon: TbBrandFramerMotion, color: "#FF00AA" },
    ],
    image: "https://plus.unsplash.com/premium_photo-1778134471869-54d3df1db7a3?q=80&w=1325&auto=format&fit=crop",
    accent: ACCENTS.emerald.main,
    accentSoft: ACCENTS.emerald.soft,
    year: "2026",
    category: "Education",
    link: "https://www.sunbirdeducationcentre.com/",
    video: "https://res.cloudinary.com/v6epphgv/video/upload/v1796378013/sunbird.mp4",
  },
  {
    id: 3,
    title: "Askay",
    subtitle: "Corporate Website & Facility Management Services",
    description:
      "A professional corporate website for Askay Hygiene Care India Pvt. Ltd., showcasing commercial cleaning, hygiene solutions, manpower services, and facility management offerings through a modern, responsive, and business-focused digital experience.",
    tags: [
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Motion", icon: TbBrandFramerMotion, color: "#FF00AA" },
    ],
    image: "https://images.unsplash.com/photo-1778431193240-72e7d9c4cd38?q=80&w=1827&auto=format&fit=crop",
    accent: ACCENTS.sapphire.main,
    accentSoft: ACCENTS.sapphire.soft,
    year: "2026",
    category: "Corporate",
    link: "https://askay.in/",
    video: "https://res.cloudinary.com/v6epphgv/video/upload/v1796378097/askay.mp4",
  },
];
