import { profile } from "./profile.ts";
export interface ProjectMedia {
  image: string;
  alt: string;
  video?: string;
  caption?: string;
}
export interface Project {
  slug: string;
  name: string;
  summary: string;
  status: string;
  category: "Selected Projects" | "Currently Building";
  stack: string[];
  media?: ProjectMedia;
  repo?: string;
  secondary?: boolean;
}
export const projects: Project[] = [
  {
    slug: "personal-attendance",
    name: "Personal Attendance",
    summary: "Attendance, synchronized company clocks, and payroll reporting.",
    status: "Implemented · ongoing development",
    category: "Selected Projects",
    stack: ["ASP.NET Core", "React", "TypeScript", "SQL Server"],
    media: {
      image: "/media/attendance.webp",
      alt: "Personal Attendance monthly report using fictional demo data",
      video: "/media/attendance.mp4",
      caption:
        "Real application walkthrough · fictional team · English captions · no audio",
    },
    repo: profile.github + "/personal-attendance",
  },
  {
    slug: "travel-planner",
    name: "Travel Planner",
    summary: "Trip planning and sharing, from dates to daily itineraries.",
    status: "Completed application",
    category: "Selected Projects",
    stack: ["Java", "Spring Boot", "React", "MySQL"],
    media: {
      image: "/media/travel.webp",
      alt: "Actual Travel Planner React homepage",
    },
    repo: profile.github + "/Travel-planning-project",
  },
  {
    slug: "super-pacman",
    name: "Super Pacman",
    summary:
      "A C++ game exploring character states, object ownership, and collision behavior.",
    status: "Completed academic project",
    category: "Selected Projects",
    stack: ["C++", "SFML", "CMake"],
    repo: profile.github + "/Pacman_Project",
    secondary: true,
  },
  {
    slug: "auto4you",
    name: "Auto4You",
    summary: "Vehicle Intelligence Platform for the Israeli automotive market.",
    status: "In active development",
    category: "Currently Building",
    stack: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Python",
    ],
  },
];
