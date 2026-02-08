import type { LucideIcon } from "lucide-react";

export interface Module {
  id: string;
  title: string;
  icon: LucideIcon;
  topics: string[];
  progress: number;
}

export interface Project {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  tags: string[];
  image: {
    id: string;
    url: string;
    hint: string;
  };
}

export interface ForumCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  threadCount: number;
}

export interface ForumThread {
  id: string;
  title: string;
  author: string;
  postedAt: string;
  replyCount: number;
}

export interface Badge {
  id: string;
  title: string;
  icon: LucideIcon;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  badges: number;
}
