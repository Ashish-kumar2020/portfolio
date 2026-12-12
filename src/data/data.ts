
import { SiGithub, SiLinkerd, SiX, SiLeetcode } from "react-icons/si";
import {  BookOpen } from "lucide-react";
import {
  Home,
  FileText,
  Code2,
  BrainCircuit,
  ChartNoAxesColumnIncreasing,

} from "lucide-react";


export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: SiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: SiLinkerd,
  },
  {
    label: "X",
    href: "https://x.com",
    icon: SiX,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com",
    icon: SiLeetcode,
  },
  {
    label: "Technical blogs",
    href: "#writing",
    icon: BookOpen,
  },
];

export const sidebarItems = [
  { label: "Dashboard", icon: Home, active: true },
  { label: "Notes", icon: FileText },
  { label: "Topics", icon: BookOpen },
  { label: "Playground", icon: Code2 },
  { label: "Interview Mode", icon: BrainCircuit },
  { label: "Progress", icon: ChartNoAxesColumnIncreasing },
];

export const stats = [
  { label: "Learning Progress", value: "72%" },
  { label: "Topics", value: "24" },
  { label: "Notes", value: "118" },
  { label: "Revisions", value: "36" },
];